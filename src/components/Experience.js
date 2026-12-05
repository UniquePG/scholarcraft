import { experience, metrics } from "@/lib/content";

export default function Experience() {
  return (
    <section className="section-pad" id="proof">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
              Experience
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
              {experience.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
              {experience.body}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {metrics.slice(0, 2).map((metric) => (
                <div
                  key={metric.label}
                  className="min-w-0 border border-[var(--color-line)] bg-[var(--color-paper-deep)] p-4"
                >
                  <p className="font-display text-3xl text-[var(--color-forest)]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{metric.label}</p>
                  {metric.note ? (
                    <p className="mt-1 text-xs text-[var(--color-brass-deep)]">{metric.note}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            {experience.achievements.map((item, index) => (
              <article key={item.title} className="border-l-2 border-[var(--color-brass)] pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
                  Achievement 0{index + 1}
                </p>
                <h3 className="font-display mt-2 text-xl text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[var(--color-ink-soft)] leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
