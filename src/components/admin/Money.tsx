"use client";

import { useState } from "react";
import { money, openItems, showSums, sumUp, type Client, type Currency } from "@/data/clients";
import { showDate, today } from "./helpers";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Spreadsheets run cells that start with these characters, so they are marked as plain text. */
const cell = (value: string | number) => {
  const text = typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? `'${value}` : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

function download(clients: Client[]) {
  const rows = clients.flatMap((c) =>
    c.payments.map((p) => [c.name, c.kind, c.stage, p.label, p.amount, c.cur, p.due, p.paid] as (string | number)[])
  );
  const csv = [["Client", "Project", "Stage", "Payment", "Amount", "Currency", "Due", "Paid on"], ...rows]
    .map((row) => row.map(cell).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `payments-${today()}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Months({ cur, year, paid }: { cur: Currency; year: string; paid: { amount: number; cur: Currency; date: string }[] }) {
  const totals = MONTHS.map((_, i) =>
    paid
      .filter((p) => p.cur === cur && p.date.startsWith(`${year}-${String(i + 1).padStart(2, "0")}`))
      .reduce((sum, p) => sum + p.amount, 0)
  );
  const top = Math.max(...totals);
  if (!top) return null;
  return (
    <ol className="months" aria-label={`Collected each month of ${year}, ${cur === "USD" ? "dollars" : "pesos"}`}>
      {totals.map((total, i) => (
        <li key={MONTHS[i]} title={`${MONTHS[i]} ${year}: ${money(total, cur)}`}>
          <span className="value">{total > 0 && (cur === "USD" ? "$" : "₱") + new Intl.NumberFormat("en-US", { notation: "compact" }).format(total)}</span>
          <i style={{ height: `${(total / top) * 100}%` }} />
          <small>{MONTHS[i]}</small>
        </li>
      ))}
    </ol>
  );
}

export function Money({ clients }: { clients: Client[] }) {
  const now = today();
  const paid = clients
    .flatMap((c) => c.payments.filter((p) => p.paid).map((p) => ({ id: p.id, client: c, label: p.label, amount: p.amount, cur: c.cur, date: p.paid })))
    .sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set([now.slice(0, 4), ...paid.map((p) => p.date.slice(0, 4))])].sort().reverse();
  const [year, setYear] = useState(years[0]);
  const inYear = paid.filter((p) => p.date.startsWith(year));
  const owed = openItems(clients).filter((i) => i.type === "payment");

  return (
    <section>
      <div className="head">
        <h1>Money</h1>
        <div className="actions">
          {years.length > 1 && (
            <select aria-label="Year" value={year} onChange={(e) => setYear(e.target.value)}>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          )}
          {clients.length > 0 && <button onClick={() => download(clients)}>Download as spreadsheet</button>}
        </div>
      </div>
      <dl className="figures three">
        <div>
          <dt>Collected in {year}</dt>
          <dd>{showSums(sumUp(inYear))}</dd>
        </div>
        <div>
          <dt>Collected this month</dt>
          <dd>{showSums(sumUp(paid.filter((p) => p.date.startsWith(now.slice(0, 7)))))}</dd>
        </div>
        <div>
          <dt>Still to collect</dt>
          <dd>{showSums(sumUp(owed))}</dd>
        </div>
      </dl>
      <Months cur="PHP" year={year} paid={paid} />
      <Months cur="USD" year={year} paid={paid} />
      <h2>Payments received</h2>
      <ul>
        {inYear.map((p) => (
          <li key={p.id} className="due">
            <span className="when">{showDate(p.date)}</span>
            <a className="what" href={`#clients/${p.client.id}`}>
              {p.client.name}
              <small>{p.label || "Payment"}</small>
            </a>
            <span className="amount">{money(p.amount, p.cur)}</span>
          </li>
        ))}
      </ul>
      {inYear.length === 0 && <p className="soft">Payments you mark as paid show up here.</p>}
    </section>
  );
}
