import { faqs } from "@/lib/content";

export default function FAQ() {
  return (
    <section className="section-pad" id="faq">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
          FAQ
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
          Straight answers before you brief a project
        </h2>

        <div className="mt-10 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="cursor-pointer list-none font-display text-lg text-[var(--color-ink)] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  <span className="min-w-0 overflow-wrap-anywhere">{item.q}</span>
                  <span className="shrink-0 text-[var(--color-brass-deep)] transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-[var(--color-ink-soft)] leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
