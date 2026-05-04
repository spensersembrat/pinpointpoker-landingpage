import type { Metadata } from "next";
import "./globals.css";
import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteTitle =
  "PinPoint Poker | Turn Your Poker Hands Into Viral Content";
const siteDescription =
  "PinPoint Poker transforms your best poker moments into high-retention clips for TikTok, Reels, and YouTube Shorts. Trusted by high-stakes players.";

/** Dedicated image for Open Graph / link previews. */
const ogImage = "/img/social.jpg";

export const metadata: Metadata = {
  /** Use www — apex redirects HTML but static asset paths can 404; crawlers need resolvable og:image URLs. */
  metadataBase: new URL("https://www.pinpointpoker.com"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "PinPoint Poker",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "PinPoint Poker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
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
