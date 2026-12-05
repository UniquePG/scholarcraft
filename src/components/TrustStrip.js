import { indexing, metrics } from "@/lib/content";

export default function TrustStrip() {
  return (
    <section className="border-y border-[var(--color-line)] bg-[var(--color-paper-deep)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          Publication targets
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {indexing.map((item) => (
            <span
              key={item}
              className="font-display text-lg text-[var(--color-forest-deep)] sm:text-xl"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 text-center md:text-left">
              <p className="font-display text-3xl text-[var(--color-forest)] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{metric.label}</p>
              {metric.note ? (
                <p className="mt-1 text-xs uppercase tracking-wide text-[var(--color-brass-deep)]">
                  {metric.note}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
