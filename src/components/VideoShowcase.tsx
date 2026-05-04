"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const videos = [
  {
    image: "/img/video1.jpeg",
    views: "4,000,000+ views in 24 hours on X",
    link: "https://x.com/GmanPoker/status/2036878019722436891",
    embedUrl: "https://platform.twitter.com/embed/Tweet.html?id=2036878019722436891&theme=dark",
    platform: "X",
    canEmbed: true,
  },
  {
    image: "/img/video2.jpg",
    views: "1,700,000+ views on Instagram",
    link: "https://www.instagram.com/reel/DOy0Aw1gU4n/",
    embedUrl: "",
    platform: "Instagram",
    canEmbed: false,
  },
  {
    image: "/img/video3.jpg",
    views: "487,000+ views on Instagram",
    link: "https://www.instagram.com/reel/DO_Y1plkfYN/",
    embedUrl: "https://www.instagram.com/reel/DO_Y1plkfYN/embed/",
    platform: "Instagram",
    canEmbed: true,
  },
];

function loadInstagramEmbed() {
  if (document.getElementById("ig-embed-script")) return;
  const script = document.createElement("script");
  script.id = "ig-embed-script";
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
  script.onload = () => {
    const win = window as unknown as Record<string, unknown>;
    if (win.instgrm) {
      (win.instgrm as { Embeds: { process: () => void } }).Embeds.process();
    }
  };
}

function processInstagramEmbeds() {
  const win = window as unknown as Record<string, unknown>;
  if (win.instgrm) {
    (win.instgrm as { Embeds: { process: () => void } }).Embeds.process();
  }
}

export default function VideoShowcase() {
  const [playing, setPlaying] = useState<number | null>(null);

  const handlePlay = useCallback((index: number) => {
    if (!videos[index].canEmbed) {
      window.open(videos[index].link, "_blank", "noopener,noreferrer");
      return;
    }
    setPlaying(index);
    if (videos[index].platform === "Instagram") {
      loadInstagramEmbed();
      setTimeout(processInstagramEmbeds, 300);
    }
  }, []);

  useEffect(() => {
    if (playing !== null && videos[playing].platform === "Instagram") {
      processInstagramEmbeds();
    }
  }, [playing]);

  return (
    <section id="sample-clips" className="px-6 py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-5xl"
      >
        <div className="mx-auto grid max-w-xs grid-cols-1 gap-4 sm:max-w-none sm:grid-cols-3 sm:gap-6">
          {videos.map((video, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-navy-border bg-navy-surface"
            >
              {playing === i ? (
                <div className="relative h-full w-full bg-black">
                  <iframe
                    src={video.embedUrl}
                    className="h-full w-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <button
                    onClick={() => setPlaying(null)}
                    className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handlePlay(i)}
                  className="relative block h-full w-full"
                >
                  <Image
                    src={video.image}
                    alt={video.views}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-all group-hover:bg-white/30 group-hover:scale-110">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              <div className="pointer-events-auto absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-8">
                <p className="text-xs font-semibold text-white">
                  {video.views}
                </p>
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-white/60 transition-colors hover:text-white"
                >
                  Open on {video.platform}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p
          variants={fadeInUp}
          className="mt-10 text-center text-lg text-muted md:text-xl"
        >
          Your best hands and stories turned into content people actually watch and share.
        </motion.p>
      </motion.div>
    </section>
  );
}
