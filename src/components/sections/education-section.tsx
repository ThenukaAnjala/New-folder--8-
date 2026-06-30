import { Award, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";

const credentials = [
  {
    icon: GraduationCap,
    type: "Education",
    title: "BSc (Hons) in Information Technology",
    detail: "SLIIT · Graduated March 2026",
  },
  {
    icon: Award,
    type: "Certifications",
    title: "SLIIT AI/ML Stage 1 & Stage 2",
    detail: "Structured foundations in applied machine learning",
  },
];

export function EducationSection() {
  return (
    <section className="bg-[var(--surface)] py-20 sm:py-28" aria-labelledby="education-title">
      <Container>
        <Reveal>
          <p className="eyebrow text-[var(--accent-soft)]">05 / Learning</p>
          <h2
            className="mt-4 text-[clamp(2.2rem,5vw,4.5rem)] font-semibold tracking-[-0.06em]"
            id="education-title"
          >
            Grounded in study. Strengthened by delivery.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;
            return (
              <Reveal delay={index * 0.08} key={credential.title}>
                <article className="credential-card">
                  <Icon
                    aria-hidden="true"
                    className="text-[var(--accent)]"
                    size={26}
                    strokeWidth={1.5}
                  />
                  <p className="eyebrow mt-8 text-[var(--muted)]">{credential.type}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
                    {credential.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{credential.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
