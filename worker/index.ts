import { SITE_CONFIG } from "../src/data/site-config";

/** Cloudflare serves the site itself. This Worker only receives the contact form and emails it to us. */

interface Env {
  EMAIL: {
    send(message: { to: string; from: { email: string; name: string }; replyTo: string; subject: string; text: string }): Promise<unknown>;
  };
}

const SENDER = "website@renzgorre.com";
const MAX_BODY = 20_000;

const reply = (status: number, body: { ok: true } | { error: string }) => Response.json(body, { status });

/** One line of trimmed text, cut to a sensible length. */
const line = (value: unknown, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

async function receiveInquiry(request: Request, env: Env) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "That message is too long. Please shorten it or email us." });

  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    return reply(400, { error: "We could not read that message. Please try again." });
  }

  const name = line(body.name);
  const email = line(body.email);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!name || !email || !message) {
    return reply(400, { error: "Name, email, and project details are required." });
  }
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return reply(400, { error: "Please provide a valid email address." });
  }
  const services = Array.isArray(body.services) ? body.services.map((s) => line(s, 60)).filter(Boolean) : [];

  try {
    await env.EMAIL.send({
      to: SITE_CONFIG.email,
      from: { email: SENDER, name: "Website inquiries" },
      replyTo: email,
      subject: `Website inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${line(body.company) || "Not given"}`,
        `Needs: ${services.join(", ") || "Not given"}`,
        `Budget: ${line(body.budget, 60) || "Not given"}`,
        "",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Inquiry not sent:", error);
    return reply(502, { error: `Your message was not sent. Please email us at ${SITE_CONFIG.email}.` });
  }
  return reply(200, { ok: true });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== "/api/contact") return reply(404, { error: "Not found." });
    if (request.method !== "POST") return reply(405, { error: "Use POST." });
    return receiveInquiry(request, env);
  },
};

export default worker;
