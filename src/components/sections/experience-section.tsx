import { ArrowDownRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section className="bg-[var(--surface)] py-24 sm:py-32" id="experience">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 / Experience"
            title="Practical work, measurable improvements."
            description="Experience shipping user-facing software and improving the systems behind it."
          />
        </Reveal>
        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {experiences.map((experience, index) => (
            <Reveal delay={index * 0.08} key={experience.company}>
              <article className="grid gap-7 py-9 lg:grid-cols-[.7fr_1.3fr] lg:gap-16 lg:py-12">
                <div>
                  <p className="eyebrow text-[var(--accent-soft)]">{experience.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
                    {experience.company}
                  </h3>
                  <p className="mt-2 text-[var(--muted)]">{experience.role}</p>
                </div>
                <div>
                  <p className="max-w-2xl leading-7 text-[var(--muted)]">
                    {experience.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {experience.highlights.map((highlight) => (
                      <li
                        className="flex gap-3 text-sm leading-6 text-[var(--foreground)]"
                        key={highlight}
                      >
                        <ArrowDownRight
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[var(--accent)]"
                          size={15}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
