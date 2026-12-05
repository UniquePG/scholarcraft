import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="section-pad bg-[var(--color-paper-deep)]" id="testimonials">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
          Testimonials
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
          What scholars say after the next approval gate
        </h2>
        <p className="mt-3 text-sm text-[var(--color-brass-deep)]">
          Placeholder quotes — replace with your real scholar feedback before launch.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="min-w-0 border border-[var(--color-line)] bg-[var(--color-white)] p-6"
            >
              <blockquote className="font-display text-lg leading-relaxed text-[var(--color-ink)]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-[var(--color-line)] pt-4 text-sm text-[var(--color-ink-soft)]">
                <span className="font-semibold text-[var(--color-forest)]">{item.name}</span>
                <span className="mt-1 block">{item.field}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
