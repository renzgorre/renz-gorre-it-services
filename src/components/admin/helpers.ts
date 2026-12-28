import { ESTIMATOR_BUILDS } from "@/data/pricing";
import type { Client, ClientData, Currency, InquiryData, Payment } from "@/data/clients";

export const newId = () => crypto.randomUUID();

// Dates are plain local YYYY-MM-DD text
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const today = () => iso(new Date());
export const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
/** The 31st becomes the last day of a shorter month. */
export const nextMonth = (s: string) => {
  const from = parse(s);
  const last = new Date(from.getFullYear(), from.getMonth() + 2, 0).getDate();
  return iso(new Date(from.getFullYear(), from.getMonth() + 1, Math.min(from.getDate(), last)));
};
export const daysTo = (s: string) => Math.round((parse(s).getTime() - parse(today()).getTime()) / 86_400_000);
export const showDate = (s: string) =>
  parse(s).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    ...(s.slice(0, 4) === today().slice(0, 4) ? {} : { year: "numeric" }),
  });
export const longDate = (s: string) =>
  parse(s).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" });
export const away = (s: string) => {
  const n = daysTo(s);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  return n < 0 ? `${-n} ${n === -1 ? "day" : "days"} late` : `In ${n} days`;
};

export const isEmail = (s: string) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(s);
export const isPhone = (s: string) => /^[+\d\s().-]+$/.test(s) && /^\d{7,15}$/.test(s.replace(/\D/g, ""));
export const webAddress = (s: string) => {
  if (!s) return "";
  const url = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  return URL.canParse(url) ? url : "";
};

interface Kind {
  name: string;
  price: Record<Currency, number>;
  days: number;
  monthly?: boolean;
}

const build = (id: string, name: string): Kind => {
  const { baseRange, baseWeeks } = ESTIMATOR_BUILDS.find((b) => b.id === id)!;
  return { name, price: { PHP: baseRange.PHP[0], USD: baseRange.USD[0] }, days: baseWeeks[1] * 7 };
};

/** Picking one of these fills in the starting price and the time from src/data/pricing.ts. */
export const KINDS: Kind[] = [
  build("website", "Business website"),
  build("store", "Online store"),
  build("system", "Booking or custom system"),
  build("redesign", "Website redesign"),
  { name: "Monthly care", price: { PHP: 1500, USD: 35 }, days: 0, monthly: true },
  { name: "Something else", price: { PHP: 0, USD: 0 }, days: 0 },
];

export const halves = (c: ClientData): Payment[] => {
  const first = Math.ceil(c.price / 2);
  return [
    { id: newId(), label: "Kickoff", amount: first, due: c.start, paid: "", monthly: false },
    { id: newId(), label: "Launch", amount: c.price - first, due: c.due, paid: "", monthly: false },
  ];
};

export function withPreset(c: ClientData): ClientData {
  const kind = KINDS.find((k) => k.name === c.kind);
  if (!kind) return c;
  const start = c.start || today();
  const next = { ...c, start, price: kind.price[c.cur], due: kind.days ? addDays(start, kind.days) : "" };
  const monthly = { id: newId(), label: "Monthly care", amount: next.price, due: start, paid: "", monthly: true };
  return { ...next, payments: kind.monthly ? [monthly] : next.price ? halves(next) : [] };
}

export function newClient(from?: InquiryData): ClientData {
  const contact = from?.contact ?? "";
  return withPreset({
    name: from?.company || from?.name || "",
    person: from?.company ? from.name : "",
    email: isEmail(contact) ? contact : "",
    phone: isPhone(contact) ? contact : "",
    website: "",
    kind: KINDS[0].name,
    stage: from ? "Talking" : "Working",
    price: 0,
    cur: "PHP",
    start: today(),
    due: "",
    notes: from ? [from.needs, from.budget, from.message].filter(Boolean).join("\n") : "",
    payments: [],
    tasks: [],
  });
}

/** Marks a payment as paid today. A monthly one also gets next month's payment. */
export function markPaid(c: Client, paymentId: string): Client {
  const payment = c.payments.find((p) => p.id === paymentId);
  if (!payment || payment.paid) return c;
  const payments = c.payments.map((p) => (p.id === paymentId ? { ...p, paid: today() } : p));
  if (payment.monthly) payments.push({ ...payment, id: newId(), due: nextMonth(payment.due || today()) });
  return { ...c, payments };
}

export const paidSoFar = (c: ClientData) => c.payments.reduce((sum, p) => sum + (p.paid ? p.amount : 0), 0);
export const fullAmount = (c: ClientData) => c.payments.reduce((sum, p) => sum + p.amount, 0) || c.price;
