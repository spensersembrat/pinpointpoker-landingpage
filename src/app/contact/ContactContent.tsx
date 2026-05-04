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
          Work With Us
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted"
        >
          We turn your biggest poker hands and stories into viral short-form
          content. Tell us about you and your brand and we&apos;ll show you what
          we can do.
        </motion.p>

        <motion.p variants={fadeInUp} className="mt-4">
          <a
            href="mailto:oliver@pinpointpoker.com"
            className="text-sm text-gold underline underline-offset-4 transition-colors hover:text-white"
          >
            oliver@pinpointpoker.com
          </a>
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-5 flex items-center justify-center gap-5"
        >
          <a
            href="https://instagram.com/oliverbiles"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>oliverbiles</span>
          </a>
          <a
            href="https://x.com/oliverbiles"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>oliverbiles</span>
          </a>
        </motion.div>
      </motion.div>

      <div className="mt-12">
        <ContactForm />
      </div>
    </section>
  );
}
