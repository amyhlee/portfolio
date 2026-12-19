import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { ThemeObserver } from "@/components/ThemeObserver";
import { siteData } from "@/lib/portfolio-data";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteData.url),
  title: siteData.title,
  description: siteData.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteData.name,
    title: siteData.title,
    description: siteData.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.title,
    description: siteData.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
        <ThemeObserver />
        <FloatingChatWidget />
      </body>
    </html>
  );
}
