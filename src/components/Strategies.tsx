"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const services = [
  {
    number: "01",
    title: "High-Performance Short-Form Content",
    description:
      "We turn your most memorable hands into polished, 9:16 short-form videos engineered for retention, replays, and shares.",
    note: "Every clip is built to perform on TikTok, Reels, and YouTube Shorts.",
    bullets: ["Retention", "Replays", "Shares"],
  },
  {
    number: "02",
    title: "Built For Poker — Not Generic Editing",
    description: "We understand:",
    note: "That\u2019s why our content performs \u2014 and why generic editors don\u2019t.",
    bullets: ["Hand flow", "Tension", "Timing", "What makes a poker moment hit"],
  },
  {
    number: "03",
    title: "Done-For-You Content Engine",
    description: "You send footage. We handle everything:",
    note: "You get consistent, upload-ready content without thinking about it.",
    bullets: [
      "Clip selection",
      "Editing & pacing",
      "Subtitles & hooks",
      "Platform optimization",
    ],
  },
];


export default function Services() {
  return (
    <section className="px-6 py-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeInUp} className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            What We Do
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Thoughtful editing, tailored to help your poker brand grow with impact.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="rounded-2xl border border-navy-border bg-navy-surface p-5 md:p-8"
            >
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              {service.bullets && (
                <ul className="mt-3 space-y-1.5">
                  {service.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/80">
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {service.note && (
                <p className="mt-3 text-xs italic text-muted">
                  {service.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
