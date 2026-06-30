"use client";

import { useRef } from "react";

import { ArrowUpRight, GitFork } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { ProjectPreview } from "@/components/sections/project-preview";
import { socialLinks } from "@/data/navigation";
import type { Project } from "@/types/portfolio";

type StickyProjectCardProps = { readonly project: Project; readonly index: number };

export function StickyProjectCard({ project, index }: StickyProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.16, 0.86, 1], [34, 0, 0, -34]);
  const scale = useTransform(scrollYProgress, [0, 0.16, 0.82, 1], [0.96, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.82, 1], [0.58, 1, 1, 0.34]);
  const rotateX = useTransform(scrollYProgress, [0, 0.18, 0.86, 1], [7, 0, 0, -5]);
  const copyY = useTransform(scrollYProgress, [0, 0.52, 1], [0, -10, -28]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [18, -36]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.03, 0.98]);
  const railOpacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0.1, 1, 1, 0]);

  return (
    <article className={`project-scroll-scene stage-${project.visual}`} ref={cardRef}>
      <motion.div
        className="project-browser sticky top-20 overflow-hidden rounded-[2rem] bg-[var(--surface-elevated)] sm:top-24 sm:rounded-[2.5rem]"
        style={reducedMotion ? undefined : { y, scale, opacity, rotateX }}
      >
        <motion.div
          aria-hidden="true"
          className="project-edge-light"
          style={reducedMotion ? undefined : { opacity: railOpacity }}
        />
        <div className="browser-toolbar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-address">thenuka.dev / work / {project.id}</span>
          <span className="browser-status">LIVE</span>
        </div>
        <div className="grid min-h-[min(780px,calc(100vh-7rem))] lg:grid-cols-[.98fr_1.02fr]">
          <motion.div
            className="order-2 flex flex-col p-6 sm:p-9 lg:order-1 lg:p-12"
            style={reducedMotion ? undefined : { y: copyY }}
          >
            <p className="eyebrow text-[var(--accent-soft)]">0{index + 1} / Featured project</p>
            <h3 className="mt-5 text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[.9] tracking-[-0.07em]">
              {project.title}
            </h3>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              {project.summary}
            </p>
            <dl className="mt-8 grid gap-5 border-y border-white/10 py-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-[var(--muted)]">Role</dt>
                <dd className="mt-2 leading-6">{project.role}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[var(--muted)]">Result</dt>
                <dd className="mt-2 leading-6">{project.result}</dd>
              </div>
            </dl>
            <div className="mt-6 grid gap-4 text-sm leading-6 sm:grid-cols-2">
              <p>
                <span className="font-medium text-[var(--accent-soft)]">Challenge · </span>
                {project.challenge}
              </p>
              <p>
                <span className="font-medium text-[var(--accent-soft)]">Approach · </span>
                {project.solution}
              </p>
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-9">
              <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li className="tech-tag" key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
              <a
                className="inline-link focus-ring"
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
              >
                <GitFork aria-hidden="true" size={16} /> GitHub{" "}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </motion.div>
          <div className="order-1 min-h-[300px] overflow-hidden p-4 sm:p-6 lg:order-2 lg:min-h-0 lg:p-8">
            <motion.div
              className="h-full"
              style={reducedMotion ? undefined : { y: mediaY, scale: mediaScale }}
            >
              <ProjectPreview title={project.title} visual={project.visual} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
