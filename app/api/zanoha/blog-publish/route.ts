import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { MongoServerError, ObjectId } from "mongodb";
import { connectToDatabase } from "../../../lib/mongodb";

export const runtime = "nodejs";

const reservedSlugs = new Set(["depression-treatment-new-jersey", "medications-vs-therapy-anxiety-guide"]);
const json = (body: unknown, status = 200) => Response.json(body, {
  status, headers: { "Cache-Control": "no-store" },
});

function field(input: Record<string, unknown>, name: string, max: number) {
  const value = input[name];
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function imageAllowed(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2000) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port &&
      (url.hostname.endsWith(".public.blob.vercel-storage.com") || url.hostname === "img.clerk.com");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const expected = process.env.ZANOHA_BLOG_PUBLISH_KEY ?? "";
  if (!/^[a-f0-9]{64}$/.test(expected)) return json({ error: "Publishing connection unavailable." }, 503);
  const supplied = /^Bearer ([a-f0-9]{64})$/.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!supplied || !timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))) {
    return json({ error: "Publishing credential required." }, 401);
  }

  const input = await request.json().catch(() => null);
  if (!input || typeof input.id !== "string" || !/^[a-f0-9]{24}$/.test(input.id) ||
      !Number.isSafeInteger(input.revision) || input.revision < 1) {
    return json({ error: "Invalid article revision." }, 400);
  }

  const slug = field(input, "slug", 100);
  const title = field(input, "title", 180);
  const content = field(input, "body", 50_000);
  const images = input.images ?? [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title || !content ||
      !Array.isArray(images) || images.length > 5 || !images.every(imageAllowed)) {
    return json({ error: "Malformed article or unsupported image host." }, 400);
  }
  if (reservedSlugs.has(slug)) return json({ error: "This slug redirects to an existing page." }, 422);
  const tags = Array.isArray(input.tags)
    ? input.tags.filter((tag: unknown): tag is string => typeof tag === "string").slice(0, 15).map((tag: string) => tag.slice(0, 60))
    : [];

  try {
    const { db } = await connectToDatabase();
    const posts = db.collection("posts");
    const id = new ObjectId(input.id);
    const now = new Date();
    const current = await posts.findOne({ _id: id });
    if (current && (current.zanohaManaged !== true || current.slug !== slug ||
        current.zanohaRevision > input.revision)) return json({ error: "Article revision or slug conflicts with a live post." }, 409);
    if (current?.zanohaRevision !== input.revision) {
      if (await posts.findOne({ slug, _id: { $ne: id } }, { projection: { _id: 1 } })) {
        return json({ error: "That slug is already used." }, 422);
      }
      // Other site authors can keep their existing posts. This unique index serializes new Zanoha slugs.
      await posts.createIndex({ slug: 1, zanohaManaged: 1 }, {
        name: "zanoha_managed_blog_slug", unique: true, partialFilterExpression: { zanohaManaged: true },
      });
      const filter = current
        ? { _id: id, zanohaManaged: true, zanohaRevision: current.zanohaRevision }
        : { _id: id, zanohaManaged: true, zanohaRevision: { $exists: false } };
      const result = await posts.updateOne(filter, {
        $set: {
          title, slug, content, tags, images, image: images[0] ?? "",
          imageAlt: field(input, "imageAlt", 180), category: field(input, "category", 80),
          excerpt: field(input, "excerpt", 360), seoTitle: field(input, "metaTitle", 180),
          seoDescription: field(input, "metaDescription", 320),
          status: "published", updatedAt: now, zanohaManaged: true, zanohaRevision: input.revision,
        },
        $setOnInsert: { createdAt: now, publishedAt: now, author: "Zanoha", views: 0 },
      }, { upsert: !current });
      if (!result.matchedCount && !result.upsertedCount) return json({ error: "The article changed. Retry the same revision." }, 409);
    }
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/sitemap.xml");
    return json({ ok: true, slug });
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return json({ error: "The article or slug changed. Retry the same revision." }, 409);
    }
    console.error("[zanoha/blog-publish]", error instanceof Error ? error.name : "Error");
    return json({ error: "Publication could not be confirmed." }, 500);
  }
}
