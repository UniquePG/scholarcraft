"use client";

import { useState } from "react";
import { serviceOptions } from "@/lib/content";

const initial = {
  name: "",
  email: "",
  phone: "",
  service: "",
  subject: "",
  message: "",
  deadline: "",
  company: "",
};

export default function LeadForm({
  variant = "full",
  onSuccess,
  source = "contact",
}) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const compact = variant === "compact";

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Could not send your request.");
      }
      setStatus("success");
      setForm(initial);
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-[var(--radius-md)] border border-[color-mix(in_oklch,var(--color-forest)_25%,transparent)] bg-[color-mix(in_oklch,var(--color-forest)_8%,white)] p-5"
        role="status"
      >
        <p className="font-display text-xl text-[var(--color-forest-deep)]">
          Request received
        </p>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          Thanks — I will get back to you shortly with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-4" noValidate>
      <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field
          label="Full name"
          id={`${source}-name`}
          required
          value={form.name}
          onChange={(v) => update("name", v)}
          autoComplete="name"
        />
        {!compact && (
          <Field
            label="Email"
            id={`${source}-email`}
            type="email"
            required
            value={form.email}
            onChange={(v) => update("email", v)}
            autoComplete="email"
          />
        )}
        <Field
          label="Phone / WhatsApp"
          id={`${source}-phone`}
          required
          value={form.phone}
          onChange={(v) => update("phone", v)}
          autoComplete="tel"
        />
        <div className="grid gap-1.5">
          <label
            htmlFor={`${source}-service`}
            className="text-sm font-medium text-[var(--color-ink)]"
          >
            Service needed
          </label>
          <select
            id={`${source}-service`}
            required
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className="field-control"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        {!compact && (
          <>
            <Field
              label="Subject area"
              id={`${source}-subject`}
              value={form.subject}
              onChange={(v) => update("subject", v)}
              placeholder="e.g. Marketing, CSE, Nursing"
            />
            <Field
              label="Deadline (optional)"
              id={`${source}-deadline`}
              value={form.deadline}
              onChange={(v) => update("deadline", v)}
              placeholder="e.g. 15 April"
            />
          </>
        )}
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor={`${source}-message`}
          className="text-sm font-medium text-[var(--color-ink)]"
        >
          {compact ? "Brief message" : "Project details"}
        </label>
        <textarea
          id={`${source}-message`}
          required={compact}
          rows={compact ? 3 : 5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder={
            compact
              ? "Topic, university stage, deadline…"
              : "Tell me about your topic, current stage, and what you need help with."
          }
          className="field-control resize-y min-h-[5.5rem]"
        />
      </div>

      {/* Honeypot */}
      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${source}-company`}>Company</label>
        <input
          id={`${source}-company`}
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      {error ? (
        <p className="text-sm text-[var(--color-danger)]" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brass)] px-5 py-3 text-base font-semibold text-[var(--color-forest-deep)] transition hover:bg-[var(--color-brass-deep)] hover:text-[var(--color-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "loading" ? "Sending…" : "Get a free quote"}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}) {
  return (
    <div className="grid gap-1.5 min-w-0">
      <label htmlFor={id} className="text-sm font-medium text-[var(--color-ink)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="field-control"
      />
    </div>
  );
}
