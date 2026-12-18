// Vercel Function: POST /api/contact
// Sends the contact form to my inbox through Resend's API (same setup as Miraiko Studio).
// Anyone can POST here, so every field is checked on the server, not just in the browser.

const TO = process.env.CONTACT_TO || "learn.priyansh@gmail.com";
const KINDS = ["A full-time role", "A freelance project", "A collaboration", "Just saying hello"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "That request didn’t look like a form." }, 400);
  }

  const fields = {
    kind: KINDS.includes(text(data.kind, 40)) ? text(data.kind, 40) : KINDS[0],
    name: text(data.name, 100).replace(/\s+/g, " "),
    email: text(data.email, 200),
    message: text(data.message, 5000),
  };

  // A field people never see; bots fill it. Pretend it worked so they don't retry.
  // shortcut: this and Resend's daily cap are the only spam guards; add rate limiting if spam gets through.
  if (text(data.website, 200)) return json({ ok: true });

  if (!fields.name || !EMAIL.test(fields.email) || !fields.message)
    return json({ error: "Add your name, a valid email and a message." }, 422);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact form: RESEND_API_KEY is not set");
    return json({ error: `The form can’t send right now. Write to ${TO} instead.` }, 503);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Until a domain is verified in Resend, only onboarding@resend.dev can send, and only to the account's own address.
        from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
        to: [TO],
        reply_to: fields.email,
        subject: `${fields.kind}: ${fields.name}`,
        text: `${fields.message}\n\n${fields.name}\n${fields.email}\n\nSent from the contact form on priyanshshrivastava.in`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("contact form: Resend answered", res.status, await res.text());
      return json({ error: `That didn’t send. Try again, or write to ${TO}.` }, 502);
    }
  } catch (err) {
    console.error("contact form: could not reach Resend", err);
    return json({ error: `That didn’t send. Try again, or write to ${TO}.` }, 502);
  }

  return json({ ok: true });
}
