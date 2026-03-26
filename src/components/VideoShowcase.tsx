"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const videos = [
  {
    image: "/img/video1.jpeg",
    views: "2,400,000+ views in 24 hours on X",
    link: "https://x.com/GmanPoker/status/2036878019722436891",
  },
  {
    image: "/img/video2.jpg",
    views: "1,700,000+ views on Instagram",
    link: "https://www.instagram.com/reel/DOy0Aw1gU4n/",
  },
  {
    image: "/img/video3.jpg",
    views: "487,000+ views on Instagram",
    link: "https://www.instagram.com/reel/DO_Y1plkfYN/",
  },
];

export default function VideoShowcase() {
  return (
    <section id="sample-clips" className="px-6 py-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-5xl"
      >
        <div className="mx-auto grid max-w-xs grid-cols-1 gap-4 sm:max-w-none sm:grid-cols-3 sm:gap-6">
          {videos.map((video, i) => (
            <motion.a
              key={i}
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-navy-border bg-navy-surface"
            >
              <Image
                src={video.image}
                alt={video.views}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-all group-hover:bg-white/30 group-hover:scale-110">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Views overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-8">
                <p className="text-xs font-semibold text-white">
                  {video.views}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
        <motion.p
          variants={fadeInUp}
          className="mt-10 text-center text-lg text-muted md:text-xl"
        >
          Your best hands. Turned into content people actually watch.
        </motion.p>
      </motion.div>
    </section>
  );
}
