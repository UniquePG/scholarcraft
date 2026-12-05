"use client";

import { site } from "@/lib/content";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLead } from "@/context/LeadContext";

export default function Hero() {
  const { openLead } = useLead();
  const whatsapp = getWhatsAppUrl(
    "Hi ScholarCraft — I'd like a free consultation for my research.",
  );

  return (
    <section className="hero-plane relative overflow-hidden" id="top">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
        <div className="fade-up min-w-0">
          <p className="wordmark text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            {site.name}
          </p>
          <h1 className="font-display mt-6 max-w-2xl text-2xl leading-snug text-[var(--color-ink)] sm:text-3xl md:text-[2.1rem] md:leading-snug overflow-wrap-anywhere">
            {site.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            {site.support}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => openLead("hero")}
              className="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brass)] px-5 py-3 text-base font-semibold text-[var(--color-forest-deep)] transition hover:bg-[var(--color-brass-deep)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
            >
              Get a free consultation
            </button>
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-forest)] px-5 py-3 text-base font-semibold text-[var(--color-forest)] transition hover:bg-[var(--color-forest)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
              >
                Chat on WhatsApp
              </a>
            ) : (
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-forest)] px-5 py-3 text-base font-semibold text-[var(--color-forest)] transition hover:bg-[var(--color-forest)] hover:text-white"
              >
                Explore services
              </a>
            )}
          </div>
        </div>

        <aside className="fade-up min-w-0 rounded-[var(--radius-md)] border border-[color-mix(in_oklch,var(--color-forest)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-forest-deep)_92%,black)] p-6 text-[var(--color-paper)] shadow-[var(--shadow-soft)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass)]">
            Built for scholars
          </p>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
            <li className="border-b border-white/15 pb-4">
              Thesis & dissertation writing across every academic domain
            </li>
            <li className="border-b border-white/15 pb-4">
              Research papers aimed at SCI · Scopus · WoS · ABDC
            </li>
            <li className="border-b border-white/15 pb-4">
              Synopsis, analysis, editing, originality support & PPTs
            </li>
            <li>Confidential process with staged revisions until approval</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
