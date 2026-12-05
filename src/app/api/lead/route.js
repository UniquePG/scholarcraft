import { Resend } from "resend";
import { NextResponse } from "next/server";

function isNonEmpty(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function sanitize(value, max = 500) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — bots fill this; humans never see it.
  if (isNonEmpty(body.company)) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 200);
  const phone = sanitize(body.phone, 40);
  const service = sanitize(body.service, 120);
  const subject = sanitize(body.subject, 160);
  const message = sanitize(body.message, 4000);
  const deadline = sanitize(body.deadline, 80);
  const source = sanitize(body.source, 40) || "unknown";

  if (!name || !phone || !service) {
    return NextResponse.json(
      { error: "Name, phone and service are required." },
      { status: 400 },
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  if (source === "contact" && !email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  if (source === "popup" && !message) {
    return NextResponse.json({ error: "Please add a short message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL;
  const fromEmail = process.env.LEAD_FROM_EMAIL || "ScholarCraft <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    console.error("Missing RESEND_API_KEY or LEAD_TO_EMAIL");
    return NextResponse.json(
      {
        error:
          "Lead email is not configured yet. Set RESEND_API_KEY and LEAD_TO_EMAIL, or reach out on WhatsApp.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const text = [
    `New ScholarCraft lead (${source})`,
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Service: ${service}`,
    subject ? `Subject area: ${subject}` : null,
    deadline ? `Deadline: ${deadline}` : null,
    "",
    "Message:",
    message || "(none)",
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: Georgia, serif; color: #1f3d32; line-height: 1.5;">
      <h2 style="margin:0 0 12px;">New ScholarCraft lead</h2>
      <p style="margin:0 0 16px; color:#5c6b63;">Source: ${escapeHtml(source)}</p>
      <table style="border-collapse:collapse; width:100%; max-width:560px;">
        <tr><td style="padding:6px 0;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;"><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
        ${email ? `<tr><td style="padding:6px 0;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>` : ""}
        <tr><td style="padding:6px 0;"><strong>Service</strong></td><td>${escapeHtml(service)}</td></tr>
        ${subject ? `<tr><td style="padding:6px 0;"><strong>Subject</strong></td><td>${escapeHtml(subject)}</td></tr>` : ""}
        ${deadline ? `<tr><td style="padding:6px 0;"><strong>Deadline</strong></td><td>${escapeHtml(deadline)}</td></tr>` : ""}
      </table>
      <p style="margin:18px 0 6px;"><strong>Message</strong></p>
      <p style="white-space:pre-wrap; margin:0;">${escapeHtml(message || "(none)")}</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email || undefined,
      subject: `ScholarCraft lead: ${service} — ${name}`,
      text,
      html,
    });

    if (error) {
      console.error("Resend error", error);
      return NextResponse.json(
        { error: "Could not send email. Please try WhatsApp." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead API failure", err);
    return NextResponse.json(
      { error: "Could not send email. Please try WhatsApp." },
      { status: 500 },
    );
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
