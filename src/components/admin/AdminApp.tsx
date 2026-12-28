"use client";

import { useEffect, useState } from "react";
import type { Client, Inquiry } from "@/data/clients";
import { LogoMark } from "../Navbar";
import { Bill } from "./Bill";
import { ClientForm } from "./ClientForm";
import { ClientPage } from "./ClientPage";
import { Clients } from "./Clients";
import { Inquiries } from "./Inquiries";
import { Money } from "./Money";
import { SignIn } from "./SignIn";
import { Today } from "./Today";
import { useAdmin } from "./useAdmin";

const VIEWS = [
  ["today", "Today"],
  ["clients", "Clients"],
  ["inquiries", "Inquiries"],
  ["money", "Money"],
] as const;

/** What the form is open for: a client to edit, an inquiry to turn into one, or a blank one. */
export type FormFor = { client?: Client; inquiry?: Inquiry };

/** The private page at /admin. Nothing about a client is in the page itself; it all comes from worker/admin.ts. */
export function AdminApp() {
  const admin = useAdmin();
  const { state, data, load, toast, setToast } = admin;
  const [route, setRoute] = useState("today");
  const [linkKey, setLinkKey] = useState("");
  const [form, setForm] = useState<FormFor | null>(null);

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith("key=")) {
        setLinkKey(hash.slice(4));
        // Take the one-time key out of the address and the browser history
        history.replaceState(null, "", "/admin");
        return true;
      }
      setRoute(hash || "today");
      window.scrollTo(0, 0);
      return false;
    };
    if (!read()) load();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [load]);

  if (linkKey || state === "out") {
    return (
      <SignIn
        linkKey={linkKey}
        onSignedIn={() => {
          setLinkKey("");
          load();
        }}
        onLinkFailed={() => setLinkKey("")}
      />
    );
  }
  if (!data) {
    return (
      <div className="admin admin-center">
        {state === "failed" ? (
          <div>
            <p>Your clients could not be loaded.</p>
            <button onClick={load}>Try again</button>
          </div>
        ) : (
          <p className="soft">Loading…</p>
        )}
      </div>
    );
  }

  const [view, id] = route.split("/");
  const client = id ? data.clients.find((c) => c.id === id) : undefined;
  const fresh = data.inquiries.filter((i) => i.status === "new").length;

  if (view === "bill" && client) return <Bill client={client} admin={admin} />;

  return (
    <div className="admin">
      <header className="top">
        <a href="#today" aria-label="Today">
          <LogoMark className="mark" />
        </a>
        <nav aria-label="Main">
          {VIEWS.map(([name, label]) => (
            <a key={name} href={`#${name}`} aria-current={view === name ? "page" : undefined}>
              {label}
              {name === "inquiries" && fresh > 0 && (
                <span className="count">
                  {fresh}
                  <span className="sr-only"> new</span>
                </span>
              )}
            </a>
          ))}
        </nav>
        <button className="main" onClick={() => setForm({})}>
          Add client
        </button>
      </header>

      <main>
        {view === "clients" && client ? (
          <ClientPage client={client} admin={admin} onEdit={() => setForm({ client })} />
        ) : view === "clients" ? (
          <Clients clients={data.clients} onAdd={() => setForm({})} />
        ) : view === "inquiries" ? (
          <Inquiries admin={admin} data={data} onMakeClient={(inquiry) => setForm({ inquiry })} />
        ) : view === "money" ? (
          <Money clients={data.clients} />
        ) : (
          <Today admin={admin} data={data} onAdd={() => setForm({})} />
        )}
      </main>

      <footer>
        <button className="plain" onClick={admin.signOut}>
          Sign out on all devices
        </button>
      </footer>

      {form && <ClientForm key={form.client?.id ?? form.inquiry?.id ?? "new"} open={form} admin={admin} onClose={() => setForm(null)} />}

      <div role="status" className={toast ? "toast" : "sr-only"}>
        {toast && <span>{toast.text}</span>}
        {toast?.undo && (
          <button
            onClick={() => {
              setToast(null);
              toast.undo?.();
            }}
          >
            Undo
          </button>
        )}
      </div>
    </div>
  );
}
