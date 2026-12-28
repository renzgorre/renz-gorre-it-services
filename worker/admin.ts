import { SITE_CONFIG } from "../src/data/site-config";
import { cleanClient, INQUIRY_STATUSES, type InquiryData } from "../src/data/clients";
import { day, readJson, reply, SENDER, type Env } from "./shared";

/**
 * The data behind /admin. There is no password: a one-time link goes to our own inbox, and opening it
 * signs that browser in. The page itself holds nothing private, so every request here checks the cookie.
 */

const COOKIE = "__Host-admin";
const LINK_MINUTES = 15;
const SESSION_DAYS = 30;
const LINKS_PER_HOUR = 5;
const MAX_CLIENT = 100_000;
const ID = /^[a-z0-9-]{6,60}$/;

const json = (body: unknown, headers: Record<string, string> = {}) =>
  Response.json(body, { headers: { "Cache-Control": "no-store", ...headers } });

const newKey = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) => byte.toString(16).padStart(2, "0")).join("");

async function hash(key: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

const cookie = (value: string, seconds: number) =>
  `${COOKIE}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;

const cookieKey = (request: Request) =>
  request.headers
    .get("Cookie")
    ?.split(/;\s*/)
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1) ?? "";

const keep = async (env: Env, key: string, kind: "link" | "session", minutes: number) =>
  env.DB.prepare("INSERT INTO signins (hash, kind, created_at, expires_at) VALUES (?, ?, ?, ?)")
    .bind(await hash(key), kind, Date.now(), Date.now() + minutes * 60_000)
    .run();

async function isSignedIn(request: Request, env: Env) {
  const key = cookieKey(request);
  if (!key) return false;
  const { results } = await env.DB.prepare("SELECT 1 FROM signins WHERE hash = ? AND kind = 'session' AND expires_at > ?")
    .bind(await hash(key), Date.now())
    .all();
  return results.length > 0;
}

/** The answer is the same whoever asks. The link can only ever go to our own inbox. */
async function emailLink(env: Env) {
  const now = Date.now();
  await env.DB.prepare("DELETE FROM signins WHERE expires_at < ?").bind(now - 3_600_000).run();
  const { results } = await env.DB.prepare("SELECT created_at FROM signins WHERE kind = 'link' AND created_at > ?")
    .bind(now - 3_600_000)
    .all<{ created_at: number }>();
  if (results.length >= LINKS_PER_HOUR || results.some((row) => row.created_at > now - 60_000)) {
    return reply(429, { error: "A link was sent a moment ago. Use the newest one in your inbox, or try again later." });
  }
  const key = newKey();
  await keep(env, key, "link", LINK_MINUTES);
  // After the # the key never reaches a server log, and an email scanner that opens the link does not use it up
  const url = `${SITE_CONFIG.url}/admin#key=${key}`;
  try {
    await env.EMAIL.send({
      to: SITE_CONFIG.inbox,
      from: { email: SENDER, name: "Renz Gorre admin" },
      subject: "Your sign-in link",
      text: [
        "Open this link to sign in to your admin page:",
        "",
        url,
        "",
        `It works once, for ${LINK_MINUTES} minutes. If you did not ask for it, ignore this email and do not forward it.`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Sign-in link not sent:", error);
    await env.DB.prepare("DELETE FROM signins WHERE hash = ?").bind(await hash(key)).run();
    return reply(502, { error: "The email could not be sent. Please try again." });
  }
  return json({ ok: true });
}

async function signIn(request: Request, env: Env) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const key = typeof body.key === "string" ? body.key : "";
  // Marking the link as used and checking it is one step, so it can never sign in two browsers
  const { results } = await env.DB.prepare(
    "UPDATE signins SET expires_at = 0 WHERE hash = ? AND kind = 'link' AND expires_at > ? RETURNING hash"
  )
    .bind(await hash(key), Date.now())
    .all();
  if (!results.length) return reply(401, { error: "That link was already used or has expired. Ask for a new one." });
  const session = newKey();
  await keep(env, session, "session", SESSION_DAYS * 1440);
  return json({ ok: true }, { "Set-Cookie": cookie(session, SESSION_DAYS * 86_400) });
}

async function signOut(env: Env) {
  await env.DB.prepare("DELETE FROM signins WHERE kind = 'session'").run();
  return json({ ok: true }, { "Set-Cookie": cookie("", 0) });
}

async function readAll(env: Env) {
  const [clients, inquiries, settings, visits] = await Promise.all([
    env.DB.prepare("SELECT id, version, data FROM clients").all<{ id: string; version: number; data: string }>(),
    env.DB.prepare("SELECT id, received_at, status, data FROM inquiries ORDER BY received_at DESC LIMIT 500").all<{
      id: string;
      received_at: string;
      status: string;
      data: string;
    }>(),
    env.DB.prepare("SELECT value FROM settings WHERE name = 'payTo'").all<{ value: string }>(),
    env.DB.prepare("SELECT name, SUM(n) AS total FROM counts WHERE day > ? GROUP BY name")
      .bind(day(30))
      .all<{ name: string; total: number }>(),
  ]);
  return json({
    clients: clients.results.map((row) => ({ ...cleanClient(JSON.parse(row.data)), id: row.id, version: row.version })),
    inquiries: inquiries.results.map((row) => ({
      ...JSON.parse(row.data),
      id: row.id,
      receivedAt: row.received_at,
      status: row.status,
    })),
    payTo: settings.results[0]?.value ?? "",
    visits: Object.fromEntries(visits.results.map((row) => [row.name, row.total])),
  });
}

const conflict = () => reply(409, { error: "Not saved, because this client was changed somewhere else. Close this and open it again to see the latest." });

async function saveClient(request: Request, env: Env, id: string) {
  const body = await readJson(request, MAX_CLIENT);
  if (body instanceof Response) return body;
  const client = cleanClient(body.client);
  if (!client.name) return reply(400, { error: "Add the client's name first." });
  const version = Number(body.version) || 0;
  const data = JSON.stringify(client);
  const { results } = await (version
    ? env.DB.prepare("UPDATE clients SET data = ?, version = version + 1 WHERE id = ? AND version = ? RETURNING version").bind(data, id, version)
    : env.DB.prepare("INSERT INTO clients (id, data) VALUES (?, ?) ON CONFLICT DO NOTHING RETURNING version").bind(id, data)
  ).all<{ version: number }>();
  return results[0] ? json({ client: { ...client, id, version: results[0].version } }) : conflict();
}

async function deleteClient(request: Request, env: Env, id: string) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const { results } = await env.DB.prepare("DELETE FROM clients WHERE id = ? AND version = ? RETURNING id")
    .bind(id, Number(body.version) || 0)
    .all();
  return results[0] ? json({ ok: true }) : conflict();
}

async function markInquiry(request: Request, env: Env, id: string) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const status = INQUIRY_STATUSES.find((s) => s === body.status);
  if (!status) return reply(400, { error: "Unknown status." });
  await env.DB.prepare("UPDATE inquiries SET status = ? WHERE id = ?").bind(status, id).run();
  return json({ ok: true });
}

async function deleteInquiry(env: Env, id: string) {
  await env.DB.prepare("DELETE FROM inquiries WHERE id = ?").bind(id).run();
  return json({ ok: true });
}

async function savePayTo(request: Request, env: Env) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const value = typeof body.payTo === "string" ? body.payTo.trim().slice(0, 1000) : "";
  await env.DB.prepare("INSERT INTO settings (name, value) VALUES ('payTo', ?) ON CONFLICT DO UPDATE SET value = excluded.value")
    .bind(value)
    .run();
  return json({ ok: true });
}

export async function handleAdmin(request: Request, env: Env): Promise<Response> {
  const { pathname, origin } = new URL(request.url);
  const [resource, id = ""] = pathname.slice("/api/admin/".length).split("/");
  const action = `${request.method} ${resource}`;

  if (request.method !== "GET" && request.headers.get("Origin") !== origin) return reply(403, { error: "Not allowed." });
  if (action === "POST link") return emailLink(env);
  if (action === "POST session") return signIn(request, env);
  if (!(await isSignedIn(request, env))) return reply(401, { error: "Please sign in." });

  if (action === "GET data") return readAll(env);
  if (action === "DELETE session") return signOut(env);
  if (action === "PUT pay-to") return savePayTo(request, env);
  if (ID.test(id)) {
    if (action === "PUT clients") return saveClient(request, env, id);
    if (action === "DELETE clients") return deleteClient(request, env, id);
    if (action === "PUT inquiries") return markInquiry(request, env, id);
    if (action === "DELETE inquiries") return deleteInquiry(env, id);
  }
  return reply(404, { error: "Not found." });
}

/** The email is what matters, so a failure to keep a copy is only logged. */
export async function keepInquiry(env: Env, inquiry: InquiryData) {
  try {
    await env.DB.prepare("INSERT INTO inquiries (id, received_at, data) VALUES (?, ?, ?)")
      .bind(crypto.randomUUID(), new Date().toISOString(), JSON.stringify(inquiry))
      .run();
  } catch (error) {
    console.error("Inquiry not kept for the admin page:", error);
  }
}
