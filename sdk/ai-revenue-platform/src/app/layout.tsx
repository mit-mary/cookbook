import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "DealForge AI",
    template: "%s | DealForge AI",
  },
  description:
    "A legal AI revenue platform for generating compliant B2B growth assets.",
  applicationName: "DealForge AI",
  keywords: [
    "AI revenue platform",
    "lead generation",
    "compliant outreach",
    "B2B SaaS",
    "ROI calculator",
  ],
  openGraph: {
    title: "DealForge AI",
    description:
      "A legal AI revenue platform for compliant lead generation, outreach drafts, and ROI reporting.",
    siteName: "DealForge AI",
    type: "website",
    locale: "zh_CN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#07110d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
