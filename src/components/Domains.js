import { domains } from "@/lib/content";

export default function Domains() {
  return (
    <section className="section-pad bg-[var(--color-forest-deep)] text-[var(--color-paper)]" id="domains">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass)]">
          Domains
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl sm:text-4xl overflow-wrap-anywhere">
          Any topic. Any academic area.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-white/75 sm:text-lg">
          Academic writing only works when the field’s vocabulary and methods survive the page.
          ScholarCraft covers the domains scholars actually bring.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((domain) => (
            <article
              key={domain.title}
              className="min-w-0 border border-white/15 bg-white/5 p-4 backdrop-blur-[2px]"
            >
              <h3 className="font-display text-lg text-[var(--color-brass)]">
                {domain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{domain.items}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
