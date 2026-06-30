"use client";

import { useEffect, useRef, useState } from "react";

import { Menu, X } from "lucide-react";

type NavigationItem = { readonly href: string; readonly label: string };
type MobileMenuProps = { readonly items: readonly NavigationItem[] };

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>("a, button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        aria-controls="mobile-navigation"
        aria-expanded={open}
        className="menu-button focus-ring"
        onClick={() => setOpen(true)}
        ref={triggerRef}
        type="button"
      >
        <Menu aria-hidden="true" size={20} /> <span className="sr-only">Open navigation menu</span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div
            className="ml-auto flex h-full max-w-sm flex-col rounded-[2rem] bg-[var(--surface-elevated)] p-6"
            id="mobile-navigation"
            ref={panelRef}
          >
            <div className="flex items-center justify-between">
              <span className="logo">
                TG<span className="text-[var(--accent)]">.</span>
              </span>
              <button
                className="menu-button focus-ring"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X aria-hidden="true" size={20} />
                <span className="sr-only">Close navigation menu</span>
              </button>
            </div>
            <nav className="mt-16 flex flex-col" aria-label="Mobile navigation">
              {items.map((item) => (
                <a
                  className="mobile-nav-link focus-ring"
                  href={item.href}
                  key={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <a
                className="button button-secondary w-full"
                href="/resume/thenuka-gunasekara-resume.txt"
                download
              >
                Download resume
              </a>
              <a
                className="button button-primary w-full"
                href="#contact"
                onClick={() => setOpen(false)}
              >
                Let&apos;s talk
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
