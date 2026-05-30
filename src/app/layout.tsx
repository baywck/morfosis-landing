import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MORFOSIS — Vision Ecosystem SaaS untuk Indonesia",
  description:
    "MORFOSIS adalah ekosistem aplikasi yang sedang dibangun untuk sekolah, keluarga, UMKM, desa, klinik, pembelajar, dan investor Indonesia dengan bantuan AI Agent.",
  metadataBase: new URL("https://morfosis.id"),
  openGraph: {
    title: "MORFOSIS — Membangun Software Indonesia untuk Kehidupan Sehari-hari",
    description: "Vision ecosystem SaaS untuk kebutuhan nyata masyarakat Indonesia.",
    url: "https://morfosis.id",
    siteName: "MORFOSIS",
    images: ["/og-image.png"],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MORFOSIS — Vision Ecosystem SaaS untuk Indonesia",
    description: "Vision ecosystem SaaS untuk kebutuhan nyata masyarakat Indonesia.",
    images: ["/og-image.png"],
  },
  themeColor: "#2563EB",
  alternates: {
    canonical: "https://morfosis.id",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
