import { ImageResponse } from "next/og";
import { startupImages } from "../../startupImages";

const ringColors = ["#FF5A1F", "#FF7A2F", "#FF9B58"];

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const { size } = await params;
  const image = startupImages.find((entry) => entry.size === size);
  if (!image) return new Response(null, { status: 404 });

  const { width, height } = image;
  const unit = Math.min(width, height);
  const ring = Math.round(unit * 0.18);
  const step = Math.round(ring * 0.32);

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      width: "100%", height: "100%", background: "#fff7f0", color: "#2d201c",
    }}>
      <div style={{ display: "flex", position: "relative", width: ring + step * 2, height: ring }}>
        {ringColors.map((color, index) => (
          <div key={color} style={{
            position: "absolute", left: step * index, top: 0, width: ring, height: ring,
            border: `${Math.round(ring * 0.045)}px solid ${color}`, borderRadius: "50%",
          }} />
        ))}
      </div>
      <div style={{
        display: "flex", marginTop: Math.round(unit * 0.045), fontWeight: 700,
        fontSize: Math.round(unit * 0.055), letterSpacing: -unit * 0.002,
      }}>
        Transcending Psychiatry
      </div>
      <div style={{
        display: "flex", marginTop: Math.round(unit * 0.016), color: "#805044",
        fontSize: Math.round(unit * 0.032),
      }}>
        Patient App
      </div>
    </div>,
    { width, height, headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" } },
  );
}
