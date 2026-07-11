type ContactPayload = {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  service?: unknown;
  message?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asText = (value: unknown) =>
  typeof value === "string" ? value.trim().slice(0, 2000) : "";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const name = asText(body.name);
  const email = asText(body.email);
  const organisation = asText(body.organisation);
  const service = asText(body.service);
  const message = asText(body.message);

  if (!name) {
    return Response.json({ ok: false, message: "Name is required." }, { status: 400 });
  }

  if (!email || !emailPattern.test(email)) {
    return Response.json({ ok: false, message: "A valid email is required." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "contact@futurixgroup.com";
  const from = process.env.CONTACT_FROM_EMAIL || "FUTURIX Website <onboarding@resend.dev>";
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
    if (process.env.NODE_ENV !== "production") {
      console.info("Contact form submission", { to, subject, text });
      return Response.json({
        ok: true,
        delivered: false,
        message: "Submission accepted in development. Configure RESEND_API_KEY to send email.",
      });
    }

    return Response.json(
      { ok: false, message: "Email delivery is not configured." },
      { status: 503 }
    );
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject,
      html,
      text,
    }),
  });

  if (!resendResponse.ok) {
    const errorText = await resendResponse.text();
    console.error("Resend contact email failed", errorText);
    return Response.json(
      { ok: false, message: "We could not send your message. Please use the direct email link." },
      { status: 502 }
    );
  }

  const result = (await resendResponse.json()) as { id?: string };

  return Response.json({
    ok: true,
    delivered: true,
    id: result.id,
    message: "Message sent.",
  });
}
