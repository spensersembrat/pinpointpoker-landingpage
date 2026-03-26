"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function ContactForm() {
  return (
    <motion.form
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      action="https://formspree.io/f/mqeywkyo"
      method="POST"
      className="mx-auto max-w-2xl space-y-6"
    >
      <motion.div variants={fadeInUp}>
        <div className="border-t border-navy-border pt-8" />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <p className="mb-4 text-sm font-medium text-white">Name</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              First Name <span className="text-muted">(required)</span>
            </label>
            <input
              type="text"
              name="firstName"
              required
              className="w-full border-b border-navy-border bg-transparent py-2 text-sm text-white focus:border-muted focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Last Name <span className="text-muted">(required)</span>
            </label>
            <input
              type="text"
              name="lastName"
              required
              className="w-full border-b border-navy-border bg-transparent py-2 text-sm text-white focus:border-muted focus:outline-none"
            />
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <label className="mb-1.5 block text-sm font-medium text-white">
          Email <span className="text-xs text-muted">(required)</span>
        </label>
        <input
          type="email"
          name="email"
          required
          className="w-full border-b border-navy-border bg-transparent py-2 text-sm text-white focus:border-muted focus:outline-none"
        />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <label className="mb-1.5 block text-sm font-medium text-white">
          Message <span className="text-xs text-muted">(required)</span>
        </label>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full resize-y rounded border border-navy-border bg-navy-surface p-3 text-sm text-white placeholder:text-muted focus:border-muted focus:outline-none"
        />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <button
          type="submit"
          className="w-full rounded-full border border-white/[0.1] bg-white/[0.06] py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(150,160,255,0.12)] backdrop-blur-md transition-all hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(150,160,255,0.2)]"
        >
          Send Message
        </button>
      </motion.div>
    </motion.form>
  );
}
