type ContactPayload = {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const defaultContactEmail = "contact@futurixgroup.com";
const rateWindows = new Map<string, { count: number; resetAt: number }>();

type ResendEmailPayload = {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  html: string;
  text: string;
};

const asText = (value: unknown, max = 2000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const sendResendEmail = (apiKey: string, payload: ResendEmailPayload) =>
  fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

export async function POST(request: Request) {
  let body: ContactPayload;

  const source = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const window = rateWindows.get(source);
  if (window && window.resetAt > now && window.count >= 10) {
    return Response.json({ ok: false, message: "Please try again later." }, { status: 429 });
  }
  rateWindows.set(source, window && window.resetAt > now ? { count: window.count + 1, resetAt: window.resetAt } : { count: 1, resetAt: now + 60_000 });
  if (rateWindows.size > 2000) for (const [key, value] of rateWindows) if (value.resetAt <= now) rateWindows.delete(key);

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ ok: false, message: "Invalid request origin." }, { status: 403 });
  }

  const raw = await request.text();
  if (raw.length > 6000) {
    return Response.json({ ok: false, message: "Request is too large." }, { status: 413 });
  }

  try {
    body = JSON.parse(raw) as ContactPayload;
  } catch {
    return Response.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: false, message: "Unable to process request." }, { status: 400 });

  const name = asText(body.name, 120).replace(/[\r\n]/g, " ");
  const email = asText(body.email, 254);
  const organisation = asText(body.organisation, 160);
  const service = asText(body.service, 160);
  const message = asText(body.message, 2000);

  if (!name) {
    return Response.json({ ok: false, message: "Name is required." }, { status: 400 });
  }

  if (!email || !emailPattern.test(email)) {
    return Response.json({ ok: false, message: "A valid email is required." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json({ ok: false, message: "Please provide a message of at least 10 characters." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || defaultContactEmail;
  const from = process.env.CONTACT_FROM_EMAIL || "FUTURIX Website <onboarding@resend.dev>";
  const autoReplyFrom = process.env.CONTACT_AUTO_REPLY_FROM_EMAIL || from;
  const apiKey = process.env.RESEND_API_KEY;
  const subject = `New FUTURIX website inquiry from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${organisation || "Not provided"}`,
    `Area of interest: ${service || "Not selected"}`,
    "",
    message || "No message provided.",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
      <h2 style="margin:0 0 16px">New FUTURIX website inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Organisation:</strong> ${escapeHtml(organisation || "Not provided")}</p>
      <p><strong>Area of interest:</strong> ${escapeHtml(service || "Not selected")}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(message || "No message provided.")}</p>
    </div>
  `;

  if (!apiKey) {
    return Response.json(
      { ok: false, message: "Email delivery is not configured." },
      { status: 503 }
    );
  }

  const resendResponse = await sendResendEmail(apiKey, {
    from,
    to: [to],
    reply_to: email,
    subject,
    html,
    text,
  });

  if (!resendResponse.ok) {
    console.error("Resend contact email failed", {
      status: resendResponse.status,
    });

    return Response.json(
      { ok: false, message: "We could not send your message. Please use the direct email link." },
      { status: 502 }
    );
  }

  const result = (await resendResponse.json()) as { id?: string };

  const autoReplySubject = "Thank you for contacting FUTURIX";
  const autoReplyText = [
    `Dear ${name},`,
    "",
    `Thank you for contacting FUTURIX. We have received your message regarding ${service || "General Enquiry"}.`,
    "Our team will review your inquiry and respond when possible.",
    "",
    "Best regards,",
    "The FUTURIX Team",
  ].join("\n");

  const autoReplyHtml = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
      <h2 style="margin:0 0 16px">Thank you for contacting FUTURIX</h2>
      <p>Dear ${escapeHtml(name)},</p>
      <p>We have received your message regarding <strong>${escapeHtml(service || "General Enquiry")}</strong>.</p>
    <p>Our team will review your inquiry and respond when possible.</p>
      <br />
      <p>Best regards,</p>
      <p><strong>The FUTURIX Team</strong></p>
    </div>
  `;

  try {
    const autoReplyResponse = await sendResendEmail(apiKey, {
      from: autoReplyFrom,
      to: [email],
      reply_to: to,
      subject: autoReplySubject,
      html: autoReplyHtml,
      text: autoReplyText,
    });

    if (!autoReplyResponse.ok) {
      console.error("Resend auto-reply email failed", { status: autoReplyResponse.status });
    }
  } catch (autoReplyError) {
    console.error("Resend auto-reply email failed:", autoReplyError);
  }

  return Response.json({
    ok: true,
    delivered: true,
    id: result.id,
    message: "Message sent.",
  });
}
