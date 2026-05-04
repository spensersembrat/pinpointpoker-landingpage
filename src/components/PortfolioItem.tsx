"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInUp } from "@/lib/animations";

interface PortfolioItemProps {
  name: string;
  description: string;
  views: string;
  imageSrc: string;
  imageClassName?: string;
}

export default function PortfolioItem({
  name,
  description,
  views,
  imageSrc,
  imageClassName = "object-cover",
}: PortfolioItemProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="text-2xl font-semibold text-white md:text-3xl">{name}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>
        <p className="mt-3 text-sm font-medium text-white">{views}</p>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black">
          <Image src={imageSrc} alt={name} fill className={imageClassName} />
        </div>
      </motion.div>
    </div>
  );
}
