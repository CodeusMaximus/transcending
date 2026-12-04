import type { Metadata, Viewport } from "next";
export const metadata: Metadata = {
 title: "Patient App",
 description: "Access the Transcending Psychiatry patient portal and appointment scheduling.",
 manifest: "/patient-app/manifest.webmanifest",
 robots: { index: false, follow: false },
 alternates: { canonical: "/patient-app" },
 appleWebApp: { capable: true, title: "Transcending", statusBarStyle: "default" },
 icons: { apple: "/patient-app/app-icon/192" },
};
export const viewport: Viewport = { themeColor: "#fff7f0", viewportFit: "cover" };
export default function Layout({children}: {children: React.ReactNode}) { return children; }
