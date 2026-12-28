import { SITE_CONFIG } from "../src/data/site-config";
import { cleanClient, openItems, showSums, sumUp, money } from "../src/data/clients";
import { handleAdmin, keepInquiry } from "./admin";
import { day, readJson, reply, SENDER, type Env } from "./shared";

/**
 * Cloudflare serves the site itself. This Worker receives the contact forms and emails them to us,
 * keeps daily visit totals, and emails a summary every Monday (the cron in wrangler.jsonc).
 * worker/admin.ts holds the private part behind /admin.
 */

const BOTS = /bot|crawl|spider|headless|preview|externalhit|lighthouse/i;

/** One line of trimmed text, cut to a sensible length. */
const line = (value: unknown, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

const isEmail = (value: string) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value);
const isPhone = (value: string) => /^[+\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));

const cleanPath = (value: unknown) => {
  const path = line(value, 80);
  return /^\/[a-z0-9/-]*$/.test(path) ? path : "other";
};
const cleanSource = (value: unknown) => line(value, 40).toLowerCase().replace(/[^a-z0-9._-]/g, "") || "direct";

/** Counting must never get in the way of a visitor or an inquiry, so a failure is only logged. */
async function count(env: Env, name: "view" | "contact" | "inquiry", path: string, source: string) {
  try {
    await env.DB.prepare(
      "INSERT INTO counts (day, name, path, source, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1"
    )
      .bind(day(), name, path, source)
      .run();
  } catch (error) {
    console.error("Not counted:", error);
  }
}

async function receiveEvent(request: Request, env: Env) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, { error: "Not allowed." });
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (body.name !== "view" && body.name !== "contact") return reply(400, { error: "Unknown event." });
  if (!BOTS.test(request.headers.get("User-Agent") ?? "bot")) {
    await count(env, body.name, cleanPath(body.path), cleanSource(body.source));
  }
  return reply(200, { ok: true });
}

async function receiveInquiry(request: Request, env: Env) {
  const body = await readJson(request);
  if (body instanceof Response) return body;

  const name = line(body.name);
  const contact = line(body.contact) || line(body.email);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!name || !contact || !message) {
    return reply(400, { error: "Please add your name, how to reach you, and what you need." });
  }
  if (!isEmail(contact) && !isPhone(contact)) {
    return reply(400, { error: "Please provide a valid email address or mobile number." });
  }
  const services = Array.isArray(body.services) ? body.services.map((s) => line(s, 60)).filter(Boolean) : [];
  const path = cleanPath(body.path);
  const source = cleanSource(body.source);
  const company = line(body.company);
  const budget = line(body.budget, 60);
  const needs = services.join(", ");

  await keepInquiry(env, { name, contact, company, needs, budget, message, path, source });
  try {
    await env.EMAIL.send({
      to: SITE_CONFIG.inbox,
      from: { email: SENDER, name: "Website inquiries" },
      ...(isEmail(contact) ? { replyTo: contact } : {}),
      subject: `Website inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Company: ${company || "Not given"}`,
        `Needs: ${needs || "Not given"}`,
        `Budget: ${budget || "Not given"}`,
        `Sent from: ${path} (came from ${source})`,
        "",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Inquiry not sent:", error);
    return reply(502, { error: `Your message was not sent. Please email us at ${SITE_CONFIG.email}.` });
  }
  await count(env, "inquiry", path, source);
  return reply(200, { ok: true });
}

async function sendWeeklySummary(env: Env) {
  const from = day(7);
  const to = day(1);
  const totals = (column: "name" | "path" | "source", where = "") =>
    env.DB.prepare(
      `SELECT ${column} AS label, SUM(n) AS total FROM counts WHERE day BETWEEN ? AND ? ${where} GROUP BY ${column} ORDER BY total DESC LIMIT 15`
    )
      .bind(from, to)
      .all<{ label: string; total: number }>()
      .then(({ results }) => results);

  const [names, pages, sources, inquiries] = await Promise.all([
    totals("name"),
    totals("path", "AND name = 'view'"),
    totals("source", "AND name = 'view'"),
    totals("source", "AND name = 'inquiry'"),
  ]);
  const total = (name: string) => names.find((row) => row.label === name)?.total ?? 0;
  const list = (rows: { label: string; total: number }[]) =>
    rows.length ? rows.map((row) => `  ${row.total}  ${row.label}`).join("\n") : "  None";

  const rows = await env.DB.prepare("SELECT id, data FROM clients").all<{ id: string; data: string }>();
  const open = openItems(rows.results.map((row) => ({ ...cleanClient(JSON.parse(row.data)), id: row.id })));
  const due = open.filter((item) => item.due && item.due <= day(-6));
  const late = due.filter((item) => item.due < day());
  const describe = (items: typeof due) =>
    items.length
      ? items.map((i) => `  ${i.due}  ${i.client.name}: ${i.what}${i.amount ? `, ${money(i.amount, i.cur)}` : ""}`).join("\n")
      : "  None";

  await env.EMAIL.send({
    to: SITE_CONFIG.inbox,
    from: { email: SENDER, name: "Weekly summary" },
    subject: `This week: ${showSums(sumUp(due))} to collect, ${total("inquiry")} inquiries last week`,
    text: [
      "Late:",
      describe(late),
      "",
      "Due this week:",
      describe(due.filter((item) => item.due >= day())),
      "",
      `${SITE_CONFIG.url}/admin`,
      "",
      `Website, ${from} to ${to}`,
      "",
      `Page views: ${total("view")}`,
      `Taps on phone, email or chat: ${total("contact")}`,
      `Inquiries sent: ${total("inquiry")}`,
      "",
      "Pages viewed (a /preview/ or /p/ page here means a prospect may have opened it):",
      list(pages),
      "",
      "Where visitors came from:",
      list(sources),
      "",
      "Where inquiries came from:",
      list(inquiries),
    ].join("\n"),
  });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith("/api/admin/")) return handleAdmin(request, env);
    const receive = { "/api/contact": receiveInquiry, "/api/event": receiveEvent }[pathname];
    if (!receive) return reply(404, { error: "Not found." });
    if (request.method !== "POST") return reply(405, { error: "Use POST." });
    return receive(request, env);
  },
  async scheduled(_event: unknown, env: Env): Promise<void> {
    await sendWeeklySummary(env);
  },
};

export default worker;
