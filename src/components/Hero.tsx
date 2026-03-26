"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import WallOfLogos from "./WallOfLogos";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24"
      style={{
        backgroundImage: "url('/shapes/BG-shape1.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Light rays from top-right corner - contain:paint clips blur overflow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden [contain:paint]"
      >
        <div
          className="absolute -right-[10%] -top-[30%] h-[140%] w-[60%] origin-top-right rotate-[-15deg] opacity-40 blur-[20px] md:blur-[40px]"
          style={{
            background: "linear-gradient(180deg, rgba(180, 195, 255, 0.5) 0%, rgba(140, 160, 255, 0.15) 30%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-[5%] -top-[20%] h-[120%] w-[30%] origin-top-right rotate-[-8deg] opacity-30 blur-[15px] md:blur-[30px]"
          style={{
            background: "linear-gradient(180deg, rgba(200, 210, 255, 0.6) 0%, rgba(160, 175, 255, 0.1) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute -top-[15%] right-[10%] h-[110%] w-[15%] origin-top rotate-[-20deg] opacity-25 blur-[12px] md:blur-[25px]"
          style={{
            background: "linear-gradient(180deg, rgba(220, 225, 255, 0.5) 0%, transparent 60%)",
          }}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.h1
          variants={fadeInUp}
          className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          We Turn Poker Hands Into Viral Short-Form Content
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          We transform your best moments into high-retention clips built for
          TikTok, Instagram Reels, and YouTube Shorts. Trusted by high-stakes
          players. Built by poker players. Designed to grow your audience.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          <Link
            href="/contact/"
            className="inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-white/90"
          >
            Start Your First Batch
          </Link>
          <a
            href="#sample-clips"
            className="inline-block rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.06]"
          >
            View Sample Clips
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative mt-20 w-full max-w-4xl"
      >
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted">
          Trusted by <span className="font-bold text-white/60">Garrett Adelstein</span> and:
        </p>
        <WallOfLogos />
      </motion.div>
    </section>
  );
}
