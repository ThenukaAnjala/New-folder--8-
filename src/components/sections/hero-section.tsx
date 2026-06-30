import { ArrowDown, MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-screen items-end overflow-hidden pb-12 pt-32 sm:pb-16"
      id="home"
    >
      <div aria-hidden="true" className="hero-glow" />
      <Container className="relative grid gap-14 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
        <div className="max-w-4xl">
          <Reveal>
            <p className="eyebrow text-[var(--accent-soft)]">Software engineer · Sri Lanka</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="hero-title mt-5">
              Thenuka
              <br />
              Gunasekara<span className="text-[var(--accent)]">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              I build reliable mobile, web, and AI-powered products with a focus on performance,
              usability, and maintainable engineering.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#projects">View projects</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Contact me
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <Reveal className="lg:justify-self-end" delay={0.2} y={30}>
          <HeroVisual />
        </Reveal>
      </Container>
      <Container className="absolute inset-x-0 bottom-5 flex items-center justify-between text-xs uppercase tracking-[0.17em] text-[var(--muted)] sm:bottom-7">
        <span className="flex items-center gap-2">
          <MapPin aria-hidden="true" size={14} /> Available for relevant opportunities
        </span>
        <a className="focus-ring flex items-center gap-2" href="#about">
          Scroll <ArrowDown aria-hidden="true" size={14} />
        </a>
      </Container>
    </section>
  );
}
