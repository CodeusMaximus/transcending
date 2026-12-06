import type { Metadata, Viewport } from "next";
import { startupImages } from "./startupImages";
export const metadata: Metadata = {
 title: "Patient App",
 description: "Access the Transcending Psychiatry patient portal and appointment scheduling.",
 manifest: "/app/manifest.webmanifest",
 robots: { index: false, follow: false },
 alternates: { canonical: "/app" },
 appleWebApp: {
  capable: true,
  title: "Transcending",
  statusBarStyle: "default",
  startupImage: startupImages.map(({ url, media }) => ({ url, media })),
 },
 icons: { apple: "/app/app-icon/192" },
};
export const viewport: Viewport = { themeColor: "#fff7f0", viewportFit: "cover" };
export default function Layout({children}: {children: React.ReactNode}) { return children; }
