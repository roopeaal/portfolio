import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Roope Aaltonen | ICT Engineering, Networks and IoT";
const description =
  "Explore Roope Aaltonen’s portfolio, from a recycling app and Raspberry Pi devices to Linux network labs, software testing at Kuori and cloud computing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://roopeaaltonen.fi"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [
      {
        url: "/portfolio-preview.png?v=20261216",
        width: 1200,
        height: 630,
        alt: "Roope Aaltonen’s interactive portfolio with a router, switch, PC and smartphone",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">{children}</body>
    </html>
  );
}
