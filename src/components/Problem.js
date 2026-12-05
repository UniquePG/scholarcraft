import { problemPoints } from "@/lib/content";

export default function Problem() {
  return (
    <section className="section-pad" id="why">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
          The stall point
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
          Why PhD and Master’s scholars lose months on work that should move
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
          Vague guidelines, thin supervisor bandwidth and similarity panic delay degrees.
          ScholarCraft is academic writing support built for those choke points — not generic freelancing.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {problemPoints.map((point, index) => (
            <article key={point.title} className="min-w-0 border-t-2 border-[var(--color-forest)] pt-5">
              <p className="font-display text-sm text-[var(--color-brass-deep)]">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-display text-xl text-[var(--color-ink)]">
                {point.title}
              </h3>
              <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
                {point.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
