/*
 * Author: Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This file defines the global layout of the IMR Movie Portal.
 * It configures the website fonts and metadata.
 * It renders the content of each page with a consistent footer.
 * The output is a shared layout across the application.
 */

import Footer from "@/components/Footer";
import type { Metadata } from "next";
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

// Website metadata
export const metadata: Metadata = {
  title: "IMR Movies",
  description: "Browse, search, and manage movies with IMR Movies.",
};

// Global website layout
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
      </body>
    </html>
  );
}