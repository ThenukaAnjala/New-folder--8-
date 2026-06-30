import { ArrowUp, GitFork, Mail, Network } from "lucide-react";

import { socialLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/site";

import { Container } from "@/components/ui/container";
import { IconLink } from "@/components/ui/icon-link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--background)] py-8">
      <Container className="flex flex-col gap-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Built with care in Sri Lanka.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <IconLink
            href={socialLinks.linkedin}
            icon={<Network aria-hidden="true" size={16} />}
            label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          />
          <IconLink
            href={socialLinks.github}
            icon={<GitFork aria-hidden="true" size={16} />}
            label="GitHub"
            target="_blank"
            rel="noreferrer"
          />
          <IconLink
            href={socialLinks.email}
            icon={<Mail aria-hidden="true" size={16} />}
            label="Email"
          />
          <a className="icon-link focus-ring" href="#home">
            <ArrowUp aria-hidden="true" size={16} /> <span>Back to top</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
