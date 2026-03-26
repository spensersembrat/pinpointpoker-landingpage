"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import PortfolioItem from "@/components/PortfolioItem";
import WallOfLogos from "@/components/WallOfLogos";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const garrettItem = {
  name: "Garrett Adelstein",
  description:
    "Nearly 200 videos produced, transforming Garrett's hand histories into attention-grabbing shorts with a strong opening hook that appeals to a wide audience.",
  views: "50,000,000+ views",
  imageSrc: "/img/2.jpg",
};

export default function OurWorkContent() {
  return (
    <>
      <section className="px-6 pb-16 pt-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-3xl font-bold tracking-tight text-white md:text-5xl"
          >
            Testimonials
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted"
          >
            That&apos;s why players like Garrett Adelstein have trusted us to
            transform their hand histories into attention-grabbing shorts. See
            some of our work below.
          </motion.p>
          <motion.p variants={fadeInUp} className="mt-4 text-sm">
            <span className="flex items-center justify-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <Link href="/contact/" className="text-muted transition-colors hover:text-white">
                Available For Work
              </Link>
              <span className="text-muted">-</span>
              <Link
                href="/contact/"
                className="text-white underline underline-offset-4 transition-colors hover:text-muted"
              >
                Schedule a Call
              </Link>
            </span>
          </motion.p>
        </motion.div>
      </section>

      <section className="px-6 pb-12">
        <div className="mx-auto max-w-5xl">
          <PortfolioItem {...garrettItem} />
        </div>
      </section>

      {/* Garrett testimonial */}
      <section className="px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.blockquote
            variants={fadeInUp}
            className="text-xl leading-relaxed text-white/90 md:text-2xl"
          >
            &ldquo;PinPoint Poker have created nearly 200 videos for me,
            transforming hand histories into attention-grabbing shorts with
            excellent results. They don&apos;t just edit — they turn it into
            fresh, clever content with strong hooks that appeal to a wide
            audience. For anyone wanting a hands-off approach, I give
            PinPoint Poker my highest recommendation.&rdquo;
          </motion.blockquote>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <div className="relative h-32 w-32 overflow-hidden rounded-full ring-2 ring-white/10">
              <Image
                src="/img/9.jpg"
                alt="Garrett Adelstein"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-white">Garrett Adelstein</p>
              <p className="text-sm text-muted">High-Stakes Poker Professional</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="border-t border-navy-border px-6">
        <div className="mx-auto max-w-5xl">
          <WallOfLogos />
        </div>
      </section>

      {/* CTA without background image */}
      <section className="px-6 py-24">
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
    </>
  );
}
