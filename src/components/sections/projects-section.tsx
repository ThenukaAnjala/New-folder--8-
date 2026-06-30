import { ArrowUpRight, GitFork } from "lucide-react";

import { StickyProjectCard } from "@/components/motion/sticky-project-card";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { socialLinks } from "@/data/navigation";
import { featuredProjects, secondaryProjects } from "@/data/projects";

import { ProjectPreview } from "./project-preview";

export function ProjectsSection() {
  return (
    <section className="bg-[var(--background)] py-24 sm:py-32" id="projects">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 / Selected work"
            title="Useful systems, built around real constraints."
            description="A selection of mobile, web, and AI-powered projects with different technical demands."
          />
        </Reveal>
      </Container>
      <Container className="mt-10 sm:mt-16">
        <div className="project-cinematic-stage">
          {featuredProjects.map((project, index) => (
            <StickyProjectCard index={index} key={project.id} project={project} />
          ))}
        </div>
      </Container>
      <Container className="mt-20 sm:mt-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow text-[var(--accent-soft)]">More work</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                Further explorations
              </h3>
            </div>
            <a
              className="inline-link focus-ring"
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              <GitFork aria-hidden="true" size={16} /> See GitHub{" "}
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <Reveal delay={index * 0.1} key={project.id}>
              <article className="secondary-project">
                <ProjectPreview title={project.title} visual={project.visual} />
                <div className="p-6 sm:p-7">
                  <p className="eyebrow text-[var(--accent-soft)]">{project.role}</p>
                  <h4 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
                    {project.title}
                  </h4>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{project.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li className="tech-tag" key={technology}>
                        {technology}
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
