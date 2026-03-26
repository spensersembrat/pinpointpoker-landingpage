"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeIn } from "@/lib/animations";

const mainPages = [
  { href: "/", label: "Home" },
  { href: "/ourwork/", label: "Testimonials" },
  { href: "/contact/", label: "Contact" },
];

export default function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeIn}
      className="border-t border-navy-border px-6 py-12"
    >
      <div className="mx-auto flex min-w-0 max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <Link href="/">
          <Image
            src="/img/logo_full.png"
            alt="PinPoint Poker"
            width={140}
            height={28}
          />
        </Link>

        <div className="flex min-w-0 gap-10 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
              Pages
            </p>
            <ul className="space-y-2">
              {mainPages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
              Contact
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:oliver@pinpointpoker.com"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  <span className="break-all">oliver@pinpointpoker.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-navy-border pt-6">
        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} PinPoint Poker. All Rights Reserved.
        </p>
      </div>
    </motion.footer>
  );
}
