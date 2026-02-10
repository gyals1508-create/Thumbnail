import type { Metadata } from "next";
import { Geist, Geist_Mono, Dongle } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/main/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dongle = Dongle({
  weight: ["300", "400", "700"],
  variable: "--font-dongle",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thumbnail",
  description: "Thumbnail Generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dongle.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
