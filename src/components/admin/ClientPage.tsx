"use client";

import { useState } from "react";
import { money, STAGES, type Client, type Payment, type Stage } from "@/data/clients";
import { Paid } from "./Clients";
import { away, isEmail, isPhone, longDate, markPaid, newId, showDate, today, webAddress } from "./helpers";
import type { Admin } from "./useAdmin";

function reminder(client: Client, payment: Payment, payTo: string) {
  const hello = client.person.split(" ")[0] || client.name;
  const late = payment.due && payment.due < today();
  const project = client.kind === "Something else" ? "project" : client.kind.toLowerCase();
  const name = payment.label.toLowerCase();
  const label = name && name !== project ? `${name} ` : "";
  const when = !payment.due ? "is ready to be paid" : late ? `was due on ${longDate(payment.due)}` : `is due on ${longDate(payment.due)}`;
  return [
    `Hi ${hello}, just a reminder that the ${money(payment.amount, client.cur)} ${label}payment for your ${project} ${when}.`,
    ...(payTo ? [`You can pay through:\n${payTo}`] : []),
    `${late ? "If you have already paid, please send me the receipt so I can update it. " : ""}Thank you!`,
  ].join("\n\n");
}

export function ClientPage({ client, admin, onEdit }: { client: Client; admin: Admin; onEdit: () => void }) {
  const [task, setTask] = useState("");
  const [taskDue, setTaskDue] = useState("");
  const now = today();
  const site = webAddress(client.website);
  const payments = [...client.payments].sort((a, b) => (a.due || "9").localeCompare(b.due || "9"));
  const tasks = [...client.tasks].sort((a, b) => Number(a.done) - Number(b.done) || (a.due || "9").localeCompare(b.due || "9"));
  const save = (change: Partial<Client>, text: string) => admin.saveClient(client.id, { ...client, ...change }, text);

  const copyReminder = async (payment: Payment) => {
    try {
      await navigator.clipboard.writeText(reminder(client, payment, admin.data?.payTo ?? ""));
      admin.say("Reminder copied. Paste it into Messenger, a text or an email.");
    } catch {
      admin.say("Your browser did not allow copying.");
    }
  };

  return (
    <>
      <a className="back" href="#clients">
        All clients
      </a>
      <div className="head client-head">
        <div>
          <h1>{client.name}</h1>
          <p className="soft">{[client.kind, client.person].filter(Boolean).join(", ")}</p>
        </div>
        <div className="actions">
          <button onClick={onEdit}>Edit</button>
          <a className="button" href={`#bill/${client.id}`}>
            Make a bill
          </a>
        </div>
      </div>

      {(isPhone(client.phone) || isEmail(client.email) || site) && (
        <p className="reach">
          {isPhone(client.phone) && <a href={`tel:${client.phone.replace(/[^\d+]/g, "")}`}>{client.phone}</a>}
          {isEmail(client.email) && <a href={`mailto:${client.email}`}>{client.email}</a>}
          {site && (
            <a href={site} target="_blank" rel="noopener noreferrer">
              {client.website.replace(/^https?:\/\//i, "").replace(/\/$/, "")}
            </a>
          )}
        </p>
      )}

      <div className="facts">
        <label>
          Stage
          <select value={client.stage} onChange={(e) => save({ stage: e.target.value as Stage }, "Stage changed")}>
            {STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div>
          <span className="label">Project due</span>
          <b>{client.due ? showDate(client.due) : "Not set"}</b>
          {client.due && client.stage === "Working" && <small className={client.due < now ? "late" : ""}>{away(client.due)}</small>}
        </div>
        <Paid client={client} />
      </div>

      <section>
        <h2>Payments</h2>
        <ul>
          {payments.map((p) => (
            <li key={p.id} className={`due ${!p.paid && p.due && p.due < now ? "is-late" : ""}`}>
              <span className="when">
                {p.due ? showDate(p.due) : "No date"}
                {!p.paid && p.due && <small>{away(p.due)}</small>}
              </span>
              <span className="what">
                {p.label || "Payment"}
                <small>{p.paid ? `Paid ${showDate(p.paid)}` : p.monthly ? "Every month" : "Not paid yet"}</small>
              </span>
              <span className="amount">{money(p.amount, client.cur)}</span>
              {!p.paid && (
                <span className="actions">
                  <button onClick={() => copyReminder(p)}>Copy reminder</button>
                  <button onClick={() => admin.saveClient(client.id, markPaid(client, p.id), p.monthly ? "Paid. Next month is added." : "Marked as paid")}>
                    Mark paid
                  </button>
                </span>
              )}
            </li>
          ))}
        </ul>
        {payments.length === 0 && <p className="soft">No payments yet. Add them with Edit.</p>}
      </section>

      <section>
        <h2>To do</h2>
        <ul>
          {tasks.map((t) => (
            <li key={t.id} className="task">
              <label className={t.done ? "is-done" : ""}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => save({ tasks: client.tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) }, t.done ? "Back on the list" : "Done")}
                />
                <span>{t.text}</span>
              </label>
              {t.due && <small className={!t.done && t.due < now ? "late" : "soft"}>{showDate(t.due)}</small>}
              <button
                className="plain"
                aria-label={`Remove ${t.text}`}
                onClick={() => save({ tasks: client.tasks.filter((x) => x.id !== t.id) }, "Removed")}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <form
          className="add-task"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!task.trim()) return;
            const added = { id: newId(), text: task.trim(), due: taskDue, done: false };
            if (await save({ tasks: [...client.tasks, added] }, "Added")) return;
            setTask("");
            setTaskDue("");
          }}
        >
          <input value={task} onChange={(e) => setTask(e.target.value)} aria-label="New task" placeholder="Renew the domain, ask for photos…" maxLength={300} />
          <input type="date" value={taskDue} onChange={(e) => setTaskDue(e.target.value)} aria-label="Due date for the task" />
          <button>Add</button>
        </form>
      </section>

      {client.notes && (
        <section>
          <h2>Notes</h2>
          <p className="notes">{client.notes}</p>
        </section>
      )}
    </>
  );
}
