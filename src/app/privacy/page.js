import Link from "next/link";
import { site } from "@/lib/content";

export const metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles enquiry form data and confidentiality.`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link
        href="/"
        className="text-sm font-semibold text-[var(--color-forest)] underline-offset-4 hover:underline"
      >
        ← Back to {site.name}
      </Link>
      <h1 className="font-display mt-8 text-4xl text-[var(--color-forest-deep)]">
        Privacy Policy
      </h1>
      <p className="mt-4 text-[var(--color-ink-soft)] leading-relaxed">
        This page explains how enquiry information submitted through the {site.name} website is
        used. Academic project materials you later share privately are treated as confidential and
        are not published or reused.
      </p>

      <section className="mt-10 space-y-4 text-[var(--color-ink)] leading-relaxed">
        <h2 className="font-display text-2xl text-[var(--color-forest-deep)]">What we collect</h2>
        <p>
          When you submit a quote or contact form, we receive the details you provide — typically
          name, phone/WhatsApp, email (when given), service interest, subject area, message and
          optional deadline. A hidden honeypot field may be present only to block automated spam.
        </p>

        <h2 className="font-display text-2xl text-[var(--color-forest-deep)]">How we use it</h2>
        <p>
          Form submissions are emailed to the ScholarCraft inbox so we can respond to your enquiry.
          We do not sell lead data. WhatsApp or Instagram conversations you start separately are
          governed by those platforms’ policies.
        </p>

        <h2 className="font-display text-2xl text-[var(--color-forest-deep)]">Retention</h2>
        <p>
          Enquiry emails are kept as long as needed to manage the conversation and any resulting
          project. You may ask for enquiry details to be deleted by contacting us through the same
          channels you used to reach out.
        </p>

        <h2 className="font-display text-2xl text-[var(--color-forest-deep)]">Contact</h2>
        <p>
          Questions about this policy can be sent via the website contact form or WhatsApp number
          published on the site.
        </p>
      </section>
    </main>
  );
}
