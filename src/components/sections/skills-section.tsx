import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="light-section py-24 sm:py-32" id="skills">
      <Container className="grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Capabilities"
            title="Tools I use to solve the problem at hand."
            light
          />
        </Reveal>
        <div className="border-t border-black/15">
          {skillGroups.map((group, index) => (
            <Reveal delay={index * 0.06} key={group.name}>
              <article className="grid gap-5 border-b border-black/15 py-7 sm:grid-cols-[150px_1fr]">
                <h3 className="text-lg font-semibold tracking-[-0.03em] text-[var(--light-foreground)]">
                  {group.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li className="light-tech-tag" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
