"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const projects = [
  {
    title: "Garrett Adelstein",
    category: "Short-Form Content",
    year: "2025",
  },
  {
    title: "High Stakes Poker",
    category: "Session Highlights",
    year: "2024",
  },
  {
    title: "Tournament Coverage",
    category: "Event Recap",
    year: "2024",
  },
];

export default function RecentWorks() {
  return (
    <section className="px-6 py-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-12 flex items-end justify-between"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            Recent Works
          </h2>
          <Link
            href="/ourwork/"
            className="hidden text-sm font-medium text-muted transition-colors hover:text-white sm:inline-block"
          >
            See All Projects
          </Link>
        </motion.div>

        <div className="grid gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-navy-surface transition-all duration-300 hover:ring-1 hover:ring-navy-border md:aspect-[16/7]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <p className="text-lg font-semibold text-white md:text-xl">
                  {project.title}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {project.category} &middot; {project.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeInUp} className="mt-8 text-center sm:hidden">
          <Link
            href="/ourwork/"
            className="text-sm font-medium text-muted transition-colors hover:text-white"
          >
            See All Projects
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
