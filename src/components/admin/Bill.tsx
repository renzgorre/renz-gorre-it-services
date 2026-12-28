"use client";

import { useState } from "react";
import { money, type Client } from "@/data/clients";
import { SITE_CONFIG } from "@/data/site-config";
import { LogoMark } from "../Navbar";
import { fullAmount, longDate, paidSoFar, today } from "./helpers";
import type { Admin } from "./useAdmin";

/** A page to print or save as a PDF. It asks for payment and is not a tax receipt. */
export function Bill({ client, admin }: { client: Client; admin: Admin }) {
  const saved = admin.data?.payTo ?? "";
  const [payTo, setPayTo] = useState(saved);
  const full = fullAmount(client);
  const paid = paidSoFar(client);

  return (
    <div className="admin bill-page">
      <div className="bill-tools">
        <a className="back" href={`#clients/${client.id}`}>
          Back to {client.name}
        </a>
        <button className="main" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        <label>
          How clients pay you
          <textarea rows={3} value={payTo} maxLength={1000} onChange={(e) => setPayTo(e.target.value)} placeholder="GCash or bank name, account name and number" />
        </label>
        {payTo !== saved && <button onClick={() => admin.savePayTo(payTo.trim())}>Save for every bill</button>}
      </div>

      <article className="bill">
        <header>
          <LogoMark className="mark" />
          <div>
            <b>{SITE_CONFIG.companyName}</b>
            <span>{SITE_CONFIG.location}</span>
            <span>
              {SITE_CONFIG.email}, {SITE_CONFIG.phoneDisplay}
            </span>
          </div>
        </header>
        <h1>Billing statement</h1>
        <dl>
          <div>
            <dt>For</dt>
            <dd>
              {client.name}
              {client.person && <span>{client.person}</span>}
            </dd>
          </div>
          <div>
            <dt>Project</dt>
            <dd>{client.kind}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{longDate(today())}</dd>
          </div>
        </dl>
        <table>
          <thead>
            <tr>
              <th>Payment</th>
              <th>Due</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {client.payments.map((p) => (
              <tr key={p.id}>
                <td>{p.label || "Payment"}</td>
                <td>{p.due ? longDate(p.due) : "To be agreed"}</td>
                <td>{p.paid ? `Paid ${longDate(p.paid)}` : "Unpaid"}</td>
                <td>{money(p.amount, client.cur)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Total</td>
              <td>{money(full, client.cur)}</td>
            </tr>
            <tr>
              <td colSpan={3}>Paid</td>
              <td>{money(paid, client.cur)}</td>
            </tr>
            <tr className="left">
              <td colSpan={3}>Balance</td>
              <td>{money(Math.max(0, full - paid), client.cur)}</td>
            </tr>
          </tfoot>
        </table>
        {payTo && (
          <section>
            <h2>How to pay</h2>
            <p className="notes">{payTo}</p>
          </section>
        )}
        <p className="soft">This is a request for payment, not an official receipt.</p>
      </article>
    </div>
  );
}
