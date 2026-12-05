import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section className="section-pad" id="process">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
          How it works
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
          A clear sequence from brief to delivery
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--color-ink-soft)] sm:text-lg">
          No mystery milestones. Each stage has an owner, a deliverable and room for supervisor feedback.
        </p>

        <ol className="mt-12 space-y-0">
          {processSteps.map((step, index) => (
            <li key={step.stage} className="min-w-0">
              <div className="grid gap-4 py-8 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-10">
                <div>
                  <p className="font-display text-3xl text-[var(--color-forest)]">
                    {step.stage}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl text-[var(--color-ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[var(--color-ink-soft)] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
              {index < processSteps.length - 1 ? (
                <div className="stage-rule w-full opacity-80" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
