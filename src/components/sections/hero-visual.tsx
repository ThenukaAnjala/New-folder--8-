"use client";

import { useRef } from "react";

import { Braces, Code2, Cpu } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const details = [
  { icon: Code2, label: "Mobile & web", value: "React Native" },
  { icon: Cpu, label: "Applied AI", value: "ML systems" },
  { icon: Braces, label: "TypeScript", value: "Full stack" },
] as const;

export function HeroVisual() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [34, 0, -42]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.94, 1, 0.97]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [8, 0, -4]);
  const shineX = useTransform(scrollYProgress, [0, 1], ["-24%", "28%"]);

  return (
    <div
      className="hero-visual"
      ref={frameRef}
      aria-label="Software engineering focus areas"
      role="img"
    >
      <motion.div
        className="hero-screen-frame"
        style={reducedMotion ? undefined : { y, scale, rotateX }}
      >
        <div className="browser-toolbar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-address">thenuka.dev / portfolio</span>
          <span className="browser-status">READY</span>
        </div>
        <div className="hero-screen-body">
          <motion.div
            aria-hidden="true"
            className="hero-scanline"
            style={reducedMotion ? undefined : { x: shineX }}
          />
          <div>
            <p className="eyebrow text-[var(--accent-soft)]">Portfolio system</p>
            <p className="hero-screen-title">
              build
              <span className="font-editorial text-[var(--accent-soft)]"> with intent</span>
            </p>
          </div>
          <div className="hero-detail-grid">
            {details.map((detail) => {
              const Icon = detail.icon;
              return (
                <div className="hero-detail" key={detail.label}>
                  <Icon aria-hidden="true" size={17} />
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
