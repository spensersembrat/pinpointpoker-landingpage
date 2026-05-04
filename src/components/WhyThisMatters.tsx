"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const reasons = [
  {
    title: "Grow Your Audience",
    description:
      "Short-form content is how players differentiate themselves today. We transform your sessions and stories into compelling viral videos that attract attention and build a loyal new audience for your personal brand.",
  },
  {
    title: "Partnerships",
    description:
      "Greater visibility unlocks premium opportunities. Leveraging our extensive network with industry leaders, we connect you to high-value partnerships and open critical doors.",
  },
  {
    title: "Monetize Your Attention",
    description:
      "We can seamlessly integrate targeted calls-to-action into your content helping promote brands, coaching, businesses, or products. Turn your audience engagement into tangible revenue streams.",
  },
];

export default function WhyThisMatters() {
  return (
    <section className="relative px-6 py-14">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-white/[0.02]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl"
        >
          Why This Matters
        </motion.h2>

        <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {reasons.map((reason, i) => (
            <motion.div key={i} variants={fadeInUp}>
              <div className="mb-5 h-px w-10 bg-gradient-to-r from-white/30 to-transparent" />
              <h3 className="text-lg font-semibold text-white">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
