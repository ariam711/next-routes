import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";

// Load the font with the 'variable' option to use it via CSS variables if needed
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | ArtGallery Admin",
    default: "ArtGallery Admin", // Fallback title
  },
  description: "A demonstration of Next.js 16 Parallel and Intercepting Routes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-stone-950 text-stone-200`}
      >
        {/* The Root Layout wraps ALL Route Groups.
          Whether you are in (marketing) or (admin), this layout persists.
        */}
        {children}
      </body>
    </html>
  );
}
