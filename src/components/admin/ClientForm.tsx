"use client";

import { useEffect, useRef, useState } from "react";
import { money, STAGES, type ClientData, type Currency, type Payment, type Stage } from "@/data/clients";
import type { FormFor } from "./AdminApp";
import { halves, KINDS, newClient, newId, withPreset } from "./helpers";
import type { Admin } from "./useAdmin";

export function ClientForm({ open, admin, onClose }: { open: FormFor; admin: Admin; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [first] = useState<ClientData>(() => open.client ?? newClient(open.inquiry));
  const [client, setClient] = useState(first);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [sure, setSure] = useState(false);
  const isNew = !open.client;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  useEffect(() => {
    if (!sure) return;
    const timer = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(timer);
  }, [sure]);

  const set = (change: Partial<ClientData>) => setClient((c) => ({ ...c, ...change }));
  const setPayment = (id: string, change: Partial<Payment>) =>
    setClient((c) => ({ ...c, payments: c.payments.map((p) => (p.id === id ? { ...p, ...change } : p)) }));
  // Choosing what they buy fills in the rest, but only for a new client with nothing paid
  const setAndFill = (change: Partial<ClientData>) =>
    setClient((c) => {
      const next = { ...c, ...change };
      return isNew && !next.payments.some((p) => p.paid) ? withPreset(next) : next;
    });

  const once = client.payments.filter((p) => !p.monthly);
  const total = once.reduce((sum, p) => sum + p.amount, 0);
  const gap = client.price - total;
  const kinds = KINDS.map((k) => k.name);
  if (client.kind && !kinds.includes(client.kind)) kinds.push(client.kind);

  // Leaving with unsaved changes asks once, on the button itself
  const leave = () => (sure || client === first ? onClose() : setSure(true));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (saving) return;
    if (!client.name.trim()) return setError("Add the client’s name first.");
    setSaving(true);
    const id = open.client?.id ?? newId();
    const problem = await admin.saveClient(id, client, isNew ? "Client added" : "Saved", open.client?.version);
    setSaving(false);
    if (problem) return setError(problem);
    if (open.inquiry && open.inquiry.status === "new") admin.markInquiry(open.inquiry.id, "replied");
    if (isNew) window.location.hash = `clients/${id}`;
    onClose();
  };

  const field = (label: string, key: "name" | "person" | "email" | "phone" | "website", type = "text", wide = false) => (
    <label className={wide ? "wide" : ""}>
      {label}
      <input type={type} value={client[key]} autoComplete="off" onChange={(e) => set({ [key]: e.target.value })} />
    </label>
  );

  return (
    <dialog
      ref={dialog}
      aria-labelledby="form-title"
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
    >
      <form onSubmit={submit} noValidate>
        <h2 id="form-title">{isNew ? "New client" : "Edit client"}</h2>
        <div className="grid">
          {field("Business or client name", "name", "text", true)}
          {field("Contact person", "person")}
          {field("Mobile number", "phone", "tel")}
          {field("Email", "email", "email")}
          {field("Website", "website", "url")}
        </div>

        <h3>Project</h3>
        <div className="grid">
          <label>
            What they are buying
            <select value={client.kind} onChange={(e) => setAndFill({ kind: e.target.value })}>
              {kinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            Stage
            <select value={client.stage} onChange={(e) => set({ stage: e.target.value as Stage })}>
              {STAGES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Price
            <input type="number" inputMode="decimal" min="0" step="any" value={client.price || ""} onChange={(e) => set({ price: Number(e.target.value) || 0 })} />
          </label>
          <label>
            Currency
            <select value={client.cur} onChange={(e) => setAndFill({ cur: e.target.value as Currency })}>
              <option value="PHP">₱ Peso</option>
              <option value="USD">$ Dollar</option>
            </select>
          </label>
          <label>
            Start
            <input type="date" value={client.start} onChange={(e) => set({ start: e.target.value })} />
          </label>
          <label>
            Project due
            <input type="date" value={client.due} onChange={(e) => set({ due: e.target.value })} />
          </label>
        </div>

        <div className="head">
          <h3>Payments</h3>
          <button
            type="button"
            onClick={() =>
              client.payments.some((p) => p.paid)
                ? setError("A payment is already marked as paid, so change the amounts by hand.")
                : set({ payments: [...halves(client), ...client.payments.filter((p) => p.monthly)] })
            }
          >
            Split 50/50
          </button>
        </div>
        {client.payments.map((p) => (
          <div className="payment" key={p.id}>
            <label>
              For
              <input value={p.label} autoComplete="off" onChange={(e) => setPayment(p.id, { label: e.target.value })} />
            </label>
            <label>
              Amount
              <input type="number" inputMode="decimal" min="0" step="any" value={p.amount || ""} onChange={(e) => setPayment(p.id, { amount: Number(e.target.value) || 0 })} />
            </label>
            <label>
              Due
              <input type="date" value={p.due} onChange={(e) => setPayment(p.id, { due: e.target.value })} />
            </label>
            <label>
              Paid on
              <input type="date" value={p.paid} onChange={(e) => setPayment(p.id, { paid: e.target.value })} />
            </label>
            <div className="wide options">
              <label>
                <input type="checkbox" checked={p.monthly} onChange={(e) => setPayment(p.id, { monthly: e.target.checked })} />
                Every month
              </label>
              <button type="button" className="plain" onClick={() => set({ payments: client.payments.filter((x) => x.id !== p.id) })}>
                Remove
              </button>
            </div>
          </div>
        ))}
        {once.length > 0 && Math.abs(gap) > 0.004 && (
          <p className="late" role="status">
            The payments add up to {money(total, client.cur)}, which is {money(Math.abs(gap), client.cur)} {gap > 0 ? "less" : "more"} than the price.
          </p>
        )}
        <button type="button" onClick={() => set({ payments: [...client.payments, { id: newId(), label: "", amount: 0, due: "", paid: "", monthly: false }] })}>
          Add payment
        </button>

        <label className="notes-field">
          Notes
          <textarea rows={4} value={client.notes} onChange={(e) => set({ notes: e.target.value })} />
        </label>

        <div className="foot">
          <p role="alert" className="late">
            {error}
          </p>
          {open.client && (
            <button
              type="button"
              className="plain"
              onClick={async () => {
                const problem = await admin.saveClient(open.client!.id, null, "Client deleted", open.client!.version);
                if (problem) return setError(problem);
                window.location.hash = "clients";
                onClose();
              }}
            >
              Delete
            </button>
          )}
          <button type="button" className="push" onClick={leave}>
            {sure ? "Discard changes?" : "Cancel"}
          </button>
          <button className="main" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
