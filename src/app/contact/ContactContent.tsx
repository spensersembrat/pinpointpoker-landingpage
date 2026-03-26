"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function ContactContent() {
  return (
    <section className="px-6 pb-24 pt-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-2xl text-center"
      >
        <motion.h1
          variants={fadeInUp}
          className="text-3xl font-bold tracking-tight text-white md:text-5xl"
        >
          Let&apos;s Start Building
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted"
        >
          We turn your biggest poker hands into viral short-form content. Tell
          us about your brand and we&apos;ll show you what we can do.
        </motion.p>

        <motion.p variants={fadeInUp} className="mt-4">
          <a
            href="mailto:oliver@pinpointpoker.com"
            className="text-sm text-gold underline underline-offset-4 transition-colors hover:text-white"
          >
            oliver@pinpointpoker.com
          </a>
        </motion.p>
      </motion.div>

      <div className="mt-12">
        <ContactForm />
      </div>
    </section>
  );
}
