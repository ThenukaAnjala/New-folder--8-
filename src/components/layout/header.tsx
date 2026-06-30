import Link from "next/link";

import { navigation } from "@/data/navigation";

import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/10 bg-black/75 px-4 py-3 backdrop-blur-md sm:px-5">
        <Link className="logo focus-ring" href="#home" aria-label="Thenuka Gunasekara, back to top">
          TG<span className="text-[var(--accent)]">.</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a className="nav-link focus-ring" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a className="nav-link focus-ring" href="/resume/thenuka-gunasekara-resume.txt" download>
            Resume
          </a>
          <a className="header-cta focus-ring" href="#contact">
            Let&apos;s talk
          </a>
        </div>
        <div className="lg:hidden">
          <MobileMenu items={navigation} />
        </div>
      </div>
    </header>
  );
}
