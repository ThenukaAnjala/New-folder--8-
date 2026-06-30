"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const introKey = "thenuka-intro-seen";

export function IntroCurtain() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.sessionStorage.getItem(introKey)) {
      const animationFrame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(animationFrame);
    }
    window.sessionStorage.setItem(introKey, "true");
    const timeout = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          className="intro-curtain"
          exit={{ opacity: 0, y: reducedMotion ? 0 : "-100%" }}
          transition={{ duration: reducedMotion ? 0.01 : 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="intro-mark">
            TG<span>.</span>
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
