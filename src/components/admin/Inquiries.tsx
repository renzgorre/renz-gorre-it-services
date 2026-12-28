"use client";

import { useState } from "react";
import type { Inquiry } from "@/data/clients";
import { isEmail } from "./helpers";
import type { Admin, AdminData } from "./useAdmin";

const TABS = [
  ["open", "Open"],
  ["closed", "Closed"],
] as const;

const received = (iso: string) =>
  new Date(iso).toLocaleString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

function Item({ inquiry, admin, onMakeClient }: { inquiry: Inquiry; admin: Admin; onMakeClient: () => void }) {
  const [sure, setSure] = useState(false);
  const { id, name, contact, company, needs, budget, message, source, status } = inquiry;
  const reply = isEmail(contact)
    ? `mailto:${contact}?subject=${encodeURIComponent("Your message to Renz Gorre IT Services")}`
    : `sms:${contact.replace(/[^\d+]/g, "")}`;

  return (
    <li className="inquiry" id={`inquiry-${id}`}>
      <div className="head">
        <h2>
          {name}
          {status === "new" && <span className="count">New</span>}
        </h2>
        <small className="soft">{received(inquiry.receivedAt)}</small>
      </div>
      <p className="soft">{[contact, company, needs, budget, source !== "direct" && `from ${source}`].filter(Boolean).join(" · ")}</p>
      <p className="notes">{message}</p>
      <div className="actions">
        <a className="button" href={reply}>
          Reply
        </a>
        <button onClick={onMakeClient}>Make a client</button>
        {status === "new" && <button onClick={() => admin.markInquiry(id, "replied")}>Mark replied</button>}
        <button className="plain" onClick={() => admin.markInquiry(id, status === "closed" ? "replied" : "closed")}>
          {status === "closed" ? "Open again" : "Close"}
        </button>
        <button className="plain" onClick={() => (sure ? admin.deleteInquiry(id) : setSure(true))} onBlur={() => setSure(false)}>
          {sure ? "Delete for good?" : "Delete"}
        </button>
      </div>
    </li>
  );
}

export function Inquiries({ admin, data, onMakeClient }: { admin: Admin; data: AdminData; onMakeClient: (inquiry: Inquiry) => void }) {
  const [tab, setTab] = useState<"open" | "closed">("open");
  const shown = data.inquiries.filter((i) => (i.status === "closed") === (tab === "closed"));
  const { view = 0, contact = 0, inquiry = 0 } = data.visits;

  return (
    <section>
      <div className="head">
        <h1>Inquiries</h1>
        <div className="tabs" role="group" aria-label="Show">
          {TABS.map(([name, label]) => (
            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="soft">
        Your site in the last 30 days: {view.toLocaleString()} page views, {contact} taps on call, text or email, {inquiry} inquiries.
      </p>
      <ul>
        {shown.map((i) => (
          <Item key={i.id} inquiry={i} admin={admin} onMakeClient={() => onMakeClient(i)} />
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="soft">{tab === "open" ? "Messages sent through your website show up here." : "Nothing closed yet."}</p>
      )}
    </section>
  );
}
