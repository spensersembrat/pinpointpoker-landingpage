"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function AboutUs() {
  return (
    <section className="px-6 py-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl"
      >
        <motion.h2
          variants={fadeInUp}
          className="mb-16 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl"
        >
          About Us
        </motion.h2>

        <div className="grid gap-16 md:grid-cols-2">
          {/* Left: image grid */}
          <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="aspect-[4/5] rounded-2xl bg-navy-surface" />
            <div className="aspect-[4/5] rounded-2xl bg-navy-surface md:translate-y-8" />
            <div className="aspect-[4/5] rounded-2xl bg-navy-surface md:-translate-y-4" />
            <div className="aspect-[4/5] rounded-2xl bg-navy-surface md:translate-y-4" />
          </motion.div>

          {/* Right: copy */}
          <motion.div variants={fadeInUp} className="flex flex-col justify-center">
            <p className="text-sm leading-relaxed text-muted">
              We live and breathe poker. We know what matters in a hand — the buildup,
              the pressure, the moment. That&apos;s why our clips feel different, and why
              they perform.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Short-form is how players get discovered now. We turn your sessions into
              content that brings attention to your name, upgrades your brand perception,
              and opens up real opportunities.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We integrate subtle CTAs into your content — brands, coaching, businesses —
              so your poker success translates into real-world income. Think of us as your
              poker content team, not just editors.
            </p>
            <Link
              href="/ourwork/"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold transition-opacity hover:opacity-80"
            >
              View Our Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
