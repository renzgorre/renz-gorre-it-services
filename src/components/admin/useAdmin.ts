"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Client, ClientData, Inquiry, InquiryStatus } from "@/data/clients";
import { newId } from "./helpers";

export interface AdminData {
  clients: Client[];
  inquiries: Inquiry[];
  payTo: string;
  visits: Partial<Record<"view" | "contact" | "inquiry", number>>;
}

export interface Toast {
  text: string;
  undo?: () => void;
}

class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api/admin/${path}`, { method, ...(body ? { body: JSON.stringify(body) } : {}) });
  } catch {
    throw new ApiError("Not saved. Check your connection and try again.", 0);
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(answer.error ?? "Something went wrong. Please try again.", response.status);
  return answer;
}

export function useAdmin() {
  const [state, setState] = useState<"loading" | "out" | "in" | "failed">("loading");
  const [data, setData] = useState<AdminData | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const latest = useRef(data);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const update = useCallback((change: (data: AdminData) => AdminData) => {
    if (!latest.current) return;
    latest.current = change(latest.current);
    setData(latest.current);
  }, []);

  const say = useCallback((text: string, undo?: () => void) => {
    clearTimeout(timer.current);
    setToast({ text, undo });
    timer.current = setTimeout(() => setToast(null), 8000);
  }, []);

  const load = useCallback(async () => {
    try {
      latest.current = await call<AdminData>("GET", "data");
      setData(latest.current);
      setState("in");
      // Opening the admin page also stops counting this browser's visits to the site (see Track.tsx)
      localStorage.setItem("me", "1");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) setState("out");
      else setState((now) => (now === "in" ? "in" : "failed"));
    }
  }, []);

  const failed = useCallback(
    (error: unknown) => {
      const status = error instanceof ApiError ? error.status : 0;
      say(error instanceof Error ? error.message : "Something went wrong.");
      if (status === 401) setState("out");
      if (status === 409) load();
      return error instanceof Error ? error.message : "Something went wrong.";
    },
    [load, say]
  );

  // Coming back to the tab brings in new inquiries and changes made on another device
  useEffect(() => {
    if (state !== "in") return;
    const refresh = () => {
      if (!document.hidden) load();
    };
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, [state, load]);

  /**
   * Saves a client, or deletes it when `client` is null. Gives back "" when saved, or what went wrong.
   * A form passes the version it opened with, so it cannot overwrite a change made since then.
   */
  const saveClient = useCallback(
    async (id: string, client: ClientData | null, text: string, openedVersion?: number): Promise<string> => {
      const before = latest.current?.clients.find((c) => c.id === id);
      const version = openedVersion ?? before?.version ?? 0;
      try {
        if (client) {
          const saved = await call<{ client: Client }>("PUT", `clients/${id}`, { version, client });
          update((d) => ({ ...d, clients: [...d.clients.filter((c) => c.id !== id), saved.client] }));
        } else {
          await call("DELETE", `clients/${id}`, { version });
          update((d) => ({ ...d, clients: d.clients.filter((c) => c.id !== id) }));
        }
        say(text, () => void saveClient(id, before ?? null, "Undone"));
        return "";
      } catch (error) {
        return failed(error);
      }
    },
    [failed, say, update]
  );

  const markInquiry = useCallback(
    async (id: string, status: InquiryStatus) => {
      try {
        await call("PUT", `inquiries/${id}`, { status });
        update((d) => ({ ...d, inquiries: d.inquiries.map((i) => (i.id === id ? { ...i, status } : i)) }));
      } catch (error) {
        failed(error);
      }
    },
    [failed, update]
  );

  const deleteInquiry = useCallback(
    async (id: string) => {
      try {
        await call("DELETE", `inquiries/${id}`);
        update((d) => ({ ...d, inquiries: d.inquiries.filter((i) => i.id !== id) }));
        say("Inquiry deleted");
      } catch (error) {
        failed(error);
      }
    },
    [failed, say, update]
  );

  const savePayTo = useCallback(
    async (payTo: string) => {
      try {
        await call("PUT", "pay-to", { payTo });
        update((d) => ({ ...d, payTo }));
        say("Saved");
      } catch (error) {
        failed(error);
      }
    },
    [failed, say, update]
  );

  const signOut = useCallback(async () => {
    try {
      await call("DELETE", "session");
      latest.current = null;
      setData(null);
      setState("out");
    } catch (error) {
      failed(error);
    }
  }, [failed]);

  return { state, data, toast, setToast, load, say, saveClient, markInquiry, deleteInquiry, savePayTo, signOut, newId };
}

export type Admin = ReturnType<typeof useAdmin>;
