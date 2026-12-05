"use client";

import { useState } from "react";
import { navLinks, site } from "@/lib/content";
import { useLead } from "@/context/LeadContext";

export default function Navbar() {
  const { openLead } = useLead();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[color-mix(in_oklch,var(--color-line)_80%,transparent)] bg-[color-mix(in_oklch,var(--color-paper)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="wordmark text-xl sm:text-2xl">
          {site.name}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--color-ink-soft)] transition hover:text-[var(--color-forest)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openLead("nav")}
            className="hidden whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-forest)] px-3.5 py-2 text-sm font-semibold text-[var(--color-forest)] transition hover:bg-[var(--color-forest)] hover:text-[var(--color-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] sm:inline-flex"
          >
            Get Free Quote
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-line)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-base font-medium text-[var(--color-ink)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openLead("nav-mobile");
              }}
              className="mt-2 inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brass)] px-4 py-2.5 text-sm font-semibold text-[var(--color-forest-deep)]"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
