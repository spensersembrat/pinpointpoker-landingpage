"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <div
        className="pointer-events-none absolute bottom-0 right-0 top-0 w-1/2"
        style={{
          backgroundImage: "url('/shapes/BG-img3.webp')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-6xl"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
        >
          Show up bigger.
          <br />
          Grow faster.
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mt-4 max-w-lg text-sm leading-relaxed text-muted"
        >
          Turn your poker into content that works for you.
          Start your first batch today.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/contact/"
            className="inline-block rounded-full border border-white/[0.1] bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(150,160,255,0.12)] backdrop-blur-md transition-all hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(150,160,255,0.2)]"
          >
            Get Started
          </Link>
          <Link
            href="/contact/"
            className="inline-block rounded-full border border-white/[0.08] px-8 py-3.5 text-sm font-medium text-muted transition-colors hover:text-white"
          >
            Book A Call
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
