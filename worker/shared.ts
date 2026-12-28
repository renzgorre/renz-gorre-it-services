export interface Statement {
  bind(...values: unknown[]): Statement;
  run(): Promise<unknown>;
  all<T>(): Promise<{ results: T[] }>;
}

export interface Env {
  EMAIL: {
    send(message: {
      to: string;
      from: { email: string; name: string };
      replyTo?: string;
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
  DB: { prepare(sql: string): Statement };
}

export const SENDER = "website@renzgorre.com";

export const reply = (status: number, body: { ok: true } | { error: string }) => Response.json(body, { status });

/** The date in the Philippines, which has no daylight saving. */
export const day = (daysAgo = 0) => new Date(Date.now() + 8 * 3_600_000 - daysAgo * 86_400_000).toISOString().slice(0, 10);

export async function readJson(request: Request, max = 20_000): Promise<Record<string, unknown> | Response> {
  const raw = await request.text();
  if (raw.length > max) return reply(413, { error: "That message is too long. Please shorten it or email us." });
  try {
    return Object(JSON.parse(raw));
  } catch {
    return reply(400, { error: "We could not read that message. Please try again." });
  }
}
