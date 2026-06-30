import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const focusAreas = [
  "React Native product work",
  "Full-stack engineering",
  "Applied AI / ML",
  "Performance-minded delivery",
];

export function AboutSection() {
  return (
    <section className="light-section py-24 sm:py-32" id="about">
      <Container className="grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            eyebrow="01 / About"
            title="Engineering that respects the user’s time."
            light
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="max-w-3xl">
            <p className="text-2xl leading-[1.35] tracking-[-0.035em] text-[var(--light-foreground)] sm:text-3xl">
              I’m a BSc (Hons) Information Technology graduate from SLIIT with industry experience
              in React Native and full-stack development. I’m most interested in products where a
              well-considered interface and a dependable system have to work as one.
            </p>
            <p className="mt-7 max-w-2xl leading-8 text-[var(--light-muted)]">
              My work spans e-commerce performance improvements, responsive web systems, and
              AI/ML-enabled applications. I care about maintainability, measurable performance, and
              building features that make sense to the people using them.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-5 border-t border-black/15 pt-6 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <li
                className="flex items-center justify-between gap-3 text-sm font-medium text-[var(--light-foreground)]"
                key={area}
              >
                {area}
                <ArrowUpRight aria-hidden="true" size={17} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
