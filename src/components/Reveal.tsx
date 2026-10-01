"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** "up" fades + slides; "wipe" uses a foil-unveil clip-path — best for images */
  variant?: "up" | "wipe";
};

const upVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const wipeVariants: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.4 },
  show: (delay: number) => ({
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] },
  }),
};

export default function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
}: RevealProps) {
  const variants = variant === "wipe" ? wipeVariants : upVariants;
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      custom={delay}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
