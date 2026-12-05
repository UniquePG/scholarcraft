import { services } from "@/lib/content";

export default function Services() {
  return (
    <section className="section-pad bg-[var(--color-paper-deep)]" id="services">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
          Services
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
          End-to-end academic writing for thesis, papers and publication
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--color-ink-soft)] sm:text-lg">
          From topic and synopsis through analysis, chapters, editing and indexed journal support —
          one workflow across every subject area.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="min-w-0 border border-[var(--color-line)] bg-[var(--color-white)] p-5 transition hover:border-[color-mix(in_oklch,var(--color-forest)_35%,var(--color-line))]"
            >
              <h3 className="font-display text-xl text-[var(--color-forest-deep)]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
                {service.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
