"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeIn } from "@/lib/animations";

export default function TopHeader() {
  return (
    <motion.header
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="fixed left-0 right-0 top-0 z-50 px-6 pt-5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/[0.06] bg-white/[0.04] px-5 py-2.5 backdrop-blur-xl">
        <Link href="/" className="block">
          <Image
            src="/img/logo_icon.png"
            alt="PinPoint Poker"
            width={28}
            height={28}
            className="block md:hidden"
          />
          <Image
            src="/img/logo_full.png"
            alt="PinPoint Poker"
            width={140}
            height={28}
            className="hidden md:block"
          />
        </Link>

        <Link
          href="/contact/"
          className="rounded-xl border border-white/[0.1] bg-white/[0.06] px-5 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.1] hover:text-white"
        >
          Get in Touch
        </Link>
      </div>
    </motion.header>
  );
}
