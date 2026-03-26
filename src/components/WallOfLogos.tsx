"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInUp, staggerContainer } from "@/lib/animations";

interface LogoItem {
  src: string;
  alt: string;
}

const logos: LogoItem[] = [
  { src: "/logos/pokercoaching.png", alt: "Poker Coaching" },
  { src: "/logos/somuchpoker.png", alt: "So Much Poker" },
  { src: "/logos/the-lodge.png", alt: "The Lodge" },
  { src: "/logos/triton.png", alt: "Triton" },
  { src: "/logos/wpt.png", alt: "WPT" },
  { src: "/logos/GG.png", alt: "GG" },
];

export default function WallOfLogos() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex min-w-0 flex-wrap items-center justify-center gap-6 py-8 sm:gap-14"
    >
      {logos.map((logo, i) => (
        <motion.div
          key={i}
          variants={fadeInUp}
          className="relative h-10 w-20 opacity-60 sm:h-12 sm:w-24"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            className="object-contain"
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
