import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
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
  title: "Amy Lee | Full-Stack & Frontend Engineer",
  description:
    "Senior full-stack and frontend engineer in New York. React, TypeScript, Next.js, and Node.js across media, health tech, and fintech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
        <FloatingChatWidget />
      </body>
    </html>
  );
}
