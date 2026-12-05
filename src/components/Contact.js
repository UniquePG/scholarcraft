"use client";

import LeadForm from "@/components/LeadForm";
import { getWhatsAppDisplay, getWhatsAppUrl } from "@/lib/whatsapp";
import { site } from "@/lib/content";

export default function Contact() {
  const whatsapp = getWhatsAppUrl();
  const display = getWhatsAppDisplay();

  return (
    <section className="section-pad bg-[var(--color-paper-deep)]" id="contact">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass-deep)]">
            Contact
          </p>
          <h2 className="font-display mt-3 text-3xl text-[var(--color-forest-deep)] sm:text-4xl overflow-wrap-anywhere">
            Share your brief. Get a clear next step.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            Tell me your topic, stage and deadline. I will reply with scope, timeline and how we start —
            confidentially.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-[var(--color-ink)] sm:text-base">
            <li className="flex gap-3 border-b border-[var(--color-line)] pb-4">
              <span className="font-semibold text-[var(--color-forest)]">Trust</span>
              <span className="text-[var(--color-ink-soft)]">
                Professional support · subject-wise writing · confidential delivery
              </span>
            </li>
            {whatsapp && display ? (
              <li>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-forest)] underline-offset-4 hover:underline"
                >
                  WhatsApp {display}
                </a>
              </li>
            ) : (
              <li className="text-[var(--color-ink-soft)]">
                Set <code className="text-[var(--color-forest)]">NEXT_PUBLIC_WHATSAPP_NUMBER</code> to
                show your WhatsApp CTA.
              </li>
            )}
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-forest)] underline-offset-4 hover:underline"
              >
                Instagram @academic.ghost.writer
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] p-5 shadow-[var(--shadow-soft)] sm:p-7">
          <LeadForm variant="full" source="contact" />
        </div>
      </div>
    </section>
  );
}
