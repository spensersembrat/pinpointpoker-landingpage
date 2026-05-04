"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function Testimonials() {
  return (
    <section className="px-6 pb-14 pt-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-3xl text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-8 flex flex-col items-center gap-3"
        >
          <div className="relative h-48 w-48 overflow-hidden rounded-full ring-2 ring-white/10">
            <Image
              src="/img/11.jpg"
              alt="Garrett Adelstein"
              fill
              className="object-cover object-[center_15%]"
            />
          </div>
          <div className="text-center">
            <p className="text-base font-semibold text-white">Garrett Adelstein</p>
            <p className="text-sm text-muted">High-Stakes Poker Professional</p>
          </div>
        </motion.div>

        <motion.blockquote
          variants={fadeInUp}
          className="text-xl leading-relaxed text-white/90 md:text-2xl lg:text-3xl"
        >
          &ldquo;PinPoint Poker have created over 200 videos for me,
          transforming hand histories and stories into attention-grabbing
          shorts with excellent results. They don&apos;t just edit — they
          turn videos into fresh, clever content with strong hooks that appeal
          to a wide audience. For anyone wanting a hands-off approach, I give
          PinPoint Poker my highest recommendation.&rdquo;
        </motion.blockquote>
      </motion.div>
    </section>
  );
}
