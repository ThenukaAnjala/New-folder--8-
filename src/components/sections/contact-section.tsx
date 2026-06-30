import { GitFork, Mail, MapPin, Network } from "lucide-react";

import { ContactForm } from "@/components/sections/contact-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconLink } from "@/components/ui/icon-link";
import { socialLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/site";

export function ContactSection() {
  return (
    <section className="bg-[var(--background)] py-24 sm:py-32" id="contact">
      <Container className="grid gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <div>
          <p className="eyebrow text-[var(--accent-soft)]">06 / Contact</p>
          <h2 className="section-title mt-5">Let&apos;s build something dependable.</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-[var(--muted)]">
            I&apos;m available for relevant software engineering opportunities, especially mobile,
            full-stack, and AI-powered product work.
          </p>
          <div className="mt-9 grid gap-3">
            <IconLink
              href={socialLinks.email}
              icon={<Mail aria-hidden="true" size={18} />}
              label={siteConfig.email}
            />
            <IconLink
              href={socialLinks.linkedin}
              icon={<Network aria-hidden="true" size={18} />}
              label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            />
            <IconLink
              href={socialLinks.github}
              icon={<GitFork aria-hidden="true" size={18} />}
              label="ThenukaAnjala"
              target="_blank"
              rel="noreferrer"
            />
            <span className="icon-link">
              <MapPin aria-hidden="true" size={18} /> <span>Sri Lanka</span>
            </span>
          </div>
          <div className="mt-9">
            <ButtonLink href="/resume/thenuka-gunasekara-resume.txt" download>
              Download resume
            </ButtonLink>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 sm:p-9">
          <h3 className="text-2xl font-semibold tracking-[-0.04em]">Start a conversation</h3>
          <p className="mt-3 leading-7 text-[var(--muted)]">
            Tell me what you&apos;re working on and how I can help.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
