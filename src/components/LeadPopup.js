"use client";

import { useEffect, useId, useRef } from "react";
import { useLead } from "@/context/LeadContext";
import LeadForm from "@/components/LeadForm";

const SESSION_KEY = "scholarcraft-lead-popup-done";

export default function LeadPopup() {
  const { isOpen, openLead, closeLead } = useLead();
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    let timer;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return undefined;
    } catch {
      /* private mode */
    }
    timer = window.setTimeout(() => {
      openLead("popup");
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [openLead]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        dismiss();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  function markDone() {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  function dismiss() {
    markDone();
    closeLead();
  }

  function handleSuccess() {
    markDone();
    window.setTimeout(() => {
      closeLead();
    }, 1800);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="popup-backdrop absolute inset-0 bg-[color-mix(in_oklch,var(--color-ink)_55%,transparent)]"
        aria-label="Close quote form"
        onClick={dismiss}
      />
      <div className="popup-panel relative z-[1] w-full max-w-md overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-white)] shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-brass-deep)]">
              Free consultation
            </p>
            <h2
              id={titleId}
              className="font-display mt-1 text-2xl text-[var(--color-forest-deep)] overflow-wrap-anywhere"
            >
              Tell me about your research
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={dismiss}
            className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-line)] px-2.5 py-1 text-sm text-[var(--color-ink-soft)] transition hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
            aria-label="Close"
          >
            Esc
          </button>
        </div>
        <div className="px-5 py-5">
          <LeadForm
            variant="compact"
            source="popup"
            onSuccess={handleSuccess}
          />
        </div>
      </div>
    </div>
  );
}
