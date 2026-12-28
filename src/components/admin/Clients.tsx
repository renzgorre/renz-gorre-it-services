"use client";

import { useState } from "react";
import { money, STAGES, type Client } from "@/data/clients";
import { fullAmount, paidSoFar, showDate, today } from "./helpers";

const TABS = ["All", ...STAGES] as const;

export function Paid({ client }: { client: Client }) {
  const paid = paidSoFar(client);
  const full = fullAmount(client);
  // A monthly client has no final amount to fill the bar towards
  if (client.payments.some((p) => p.monthly)) {
    return <small className="paid">{money(paid, client.cur)} paid so far</small>;
  }
  return (
    <span className="paid">
      <span className="track">
        <i style={{ width: `${full ? Math.min(100, (paid / full) * 100) : 0}%` }} />
      </span>
      <small>
        {money(paid, client.cur)} of {money(full, client.cur)} paid
      </small>
    </span>
  );
}

export function Clients({ clients, onAdd }: { clients: Client[]; onAdd: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const order = { Working: 0, Talking: 1, Finished: 2 };
  const shown = clients
    .filter((c) => tab === "All" || c.stage === tab)
    .filter((c) => !query || [c.name, c.person, c.email, c.phone, c.kind, c.notes].join(" ").toLowerCase().includes(query))
    .sort((a, b) => order[a.stage] - order[b.stage] || (a.due || "9").localeCompare(b.due || "9") || a.name.localeCompare(b.name));

  return (
    <section>
      <div className="head">
        <h1>Clients</h1>
        <div className="tabs" role="group" aria-label="Show">
          {TABS.map((name) => (
            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {clients.length > 5 && (
        <input type="search" placeholder="Search" aria-label="Search clients" value={search} onChange={(e) => setSearch(e.target.value)} />
      )}
      <ul>
        {shown.map((c) => (
          <li key={c.id}>
            <a className="row" href={`#clients/${c.id}`}>
              <span>
                <b>{c.name}</b>
                <small>{c.kind}</small>
              </span>
              <span className="stage">
                {c.stage}
                <small className={c.stage === "Working" && c.due && c.due < today() ? "late" : ""}>
                  {c.due ? `Due ${showDate(c.due)}` : "No due date"}
                </small>
              </span>
              <Paid client={c} />
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="soft">
          {clients.length === 0 ? (
            <>
              No clients yet.{" "}
              <button className="link" onClick={onAdd}>
                Add your first client
              </button>
            </>
          ) : query ? (
            "No client matches that search."
          ) : (
            "No clients here right now."
          )}
        </p>
      )}
    </section>
  );
}
