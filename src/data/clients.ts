/** What the admin page keeps about a client. Shared by the page and the Worker that stores it. */

export type Currency = "PHP" | "USD";
export const STAGES = ["Talking", "Working", "Finished"] as const;
export type Stage = (typeof STAGES)[number];

export interface Payment {
  id: string;
  label: string;
  amount: number;
  /** Dates are plain YYYY-MM-DD text, or "" when not set. */
  due: string;
  paid: string;
  monthly: boolean;
}

export interface Task {
  id: string;
  text: string;
  due: string;
  done: boolean;
}

export interface ClientData {
  name: string;
  person: string;
  email: string;
  phone: string;
  website: string;
  kind: string;
  stage: Stage;
  price: number;
  cur: Currency;
  start: string;
  due: string;
  notes: string;
  payments: Payment[];
  tasks: Task[];
}

export interface Client extends ClientData {
  id: string;
  /** Goes up by one on every save, so an old tab cannot overwrite newer changes. */
  version: number;
}

export const INQUIRY_STATUSES = ["new", "replied", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export interface InquiryData {
  name: string;
  contact: string;
  company: string;
  needs: string;
  budget: string;
  message: string;
  path: string;
  source: string;
}

export interface Inquiry extends InquiryData {
  id: string;
  receivedAt: string;
  status: InquiryStatus;
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const date = (value: unknown) => (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "");
const amount = (value: unknown) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n * 100) / 100, 1e10) : 0;
};
const list = (value: unknown) => (Array.isArray(value) ? value.slice(0, 200).map((item) => Object(item)) : []);
const oneOf = <T extends string>(value: unknown, options: readonly T[], fallback: T) =>
  options.includes(value as T) ? (value as T) : fallback;

/** Puts anything into the shape above, so what is stored can always be shown. */
export function cleanClient(input: unknown): ClientData {
  const c = Object(input);
  return {
    name: text(c.name, 200),
    person: text(c.person, 200),
    email: text(c.email, 200),
    phone: text(c.phone, 60),
    website: text(c.website, 300),
    kind: text(c.kind, 100),
    stage: oneOf(c.stage, STAGES, "Working"),
    price: amount(c.price),
    cur: oneOf(c.cur, ["PHP", "USD"], "PHP"),
    start: date(c.start),
    due: date(c.due),
    notes: text(c.notes, 10_000),
    payments: list(c.payments).map((p) => ({
      id: text(p.id, 40),
      label: text(p.label, 100),
      amount: amount(p.amount),
      due: date(p.due),
      paid: date(p.paid),
      monthly: p.monthly === true,
    })),
    tasks: list(c.tasks)
      .map((t) => ({ id: text(t.id, 40), text: text(t.text, 300), due: date(t.due), done: t.done === true }))
      .filter((t) => t.text),
  };
}

export const money = (n: number, cur: Currency) =>
  (cur === "USD" ? "$" : "₱") +
  n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export type Sums = Partial<Record<Currency, number>>;

/** Pesos and dollars are never added together. */
export function sumUp(items: { amount: number; cur: Currency }[]): Sums {
  const sums: Sums = {};
  for (const { amount, cur } of items) sums[cur] = (sums[cur] ?? 0) + amount;
  return sums;
}

export const showSums = (sums: Sums) =>
  (["PHP", "USD"] as const)
    .filter((cur) => sums[cur])
    .map((cur) => money(sums[cur]!, cur))
    .join(" + ") || "₱0";

export interface DueItem {
  client: ClientData & { id: string };
  type: "payment" | "project" | "task";
  /** The payment or task, or "" for the project itself. */
  itemId: string;
  what: string;
  due: string;
  amount: number;
  cur: Currency;
}

/** Everything still open, soonest first. Nothing is owed while a client is still only talking. */
export function openItems(clients: (ClientData & { id: string })[]): DueItem[] {
  return clients
    .flatMap((client): DueItem[] => {
      const base = { client, cur: client.cur };
      return [
        ...(client.stage === "Talking" ? [] : client.payments)
          .filter((p) => !p.paid)
          .map((p) => ({ ...base, type: "payment" as const, itemId: p.id, what: p.label || "Payment", due: p.due, amount: p.amount })),
        ...(client.stage === "Working" && client.due
          ? [{ ...base, type: "project" as const, itemId: "", what: "Project due", due: client.due, amount: 0 }]
          : []),
        ...client.tasks
          .filter((t) => !t.done)
          .map((t) => ({ ...base, type: "task" as const, itemId: t.id, what: t.text, due: t.due, amount: 0 })),
      ];
    })
    .sort((a, b) => (a.due || "9").localeCompare(b.due || "9"));
}
