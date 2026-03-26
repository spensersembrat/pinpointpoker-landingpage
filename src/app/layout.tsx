import type { Metadata } from "next";
import "./globals.css";
import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PinPoint Poker | Turn Your Poker Hands Into Viral Content",
  description:
    "PinPoint Poker transforms your best poker moments into high-retention clips for TikTok, Reels, and YouTube Shorts. Trusted by high-stakes players.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black font-sans text-white antialiased">
        <TopHeader />
        <div className="relative w-full min-w-0 overflow-x-clip">
          <Navbar />
          <main className="min-h-screen min-w-0 overflow-x-clip">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
