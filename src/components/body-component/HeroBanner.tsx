"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const phonesAnimation = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroBanner() {
  return (
    <section className="w-full flex justify-center px-4 mt-4">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-[1024px]"
      >
        {/* Hero Card */}
        <div className="relative w-full aspect-[1024/420] rounded-[32px] overflow-hidden">
          {/* Background */}
          <motion.div variants={fadeIn} className="absolute inset-0">
            <Image
              src="/images/hero-bg.png"
              alt="background"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Phones */}
          <motion.div
            variants={phonesAnimation}
            className="absolute inset-0 flex items-end justify-center"
          >
            <Image
              src="/images/phones-combined-final.png"
              alt="app preview"
              width={900}
              height={500}
              className="
                block
                w-[clamp(320px,85%,760px)]
                h-auto
                object-contain
                drop-shadow-[0_30px_60px_rgba(0,0,0,0.2)]
              "
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
