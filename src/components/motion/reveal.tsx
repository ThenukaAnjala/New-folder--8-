"use client";

import type { PropsWithChildren } from "react";

import { motion, useReducedMotion } from "motion/react";

type RevealProps = PropsWithChildren<{
  readonly className?: string;
  readonly delay?: number;
  readonly y?: number;
}>;

export function Reveal({ children, className, delay = 0, y = 22 }: RevealProps) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reducedMotion ? 0 : y }}
      transition={{ duration: reducedMotion ? 0.01 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
