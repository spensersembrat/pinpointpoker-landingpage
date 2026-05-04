"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-6 py-20">
      <div
        className="pointer-events-none absolute inset-0 z-0"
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
        className="relative z-10 mx-auto max-w-6xl text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
        >
          Ready to elevate your content &amp; brand?
        </motion.h2>

        <motion.div variants={fadeInUp} className="mt-10">
          <Link
            href="/contact/"
            className="inline-block rounded-full bg-white px-12 py-5 text-lg font-semibold text-black transition-all hover:bg-white/90 hover:scale-[1.02]"
          >
            Work With Us
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
