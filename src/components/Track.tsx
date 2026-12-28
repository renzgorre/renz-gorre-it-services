"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CONTACT_LINKS = /^(tel:|sms:|mailto:|viber:|https:\/\/(wa\.me|m\.me)\/)/;

/** Where this visit started: a ?utm_source= in the link, the site that linked here, or "direct". */
export function visitSource(): string {
  try {
    const saved = sessionStorage.getItem("source");
    if (saved) return saved;
    const tagged = new URLSearchParams(window.location.search).get("utm_source");
    const referrer = document.referrer ? new URL(document.referrer).hostname : "";
    const source = tagged || (referrer && referrer !== window.location.hostname ? referrer : "") || "direct";
    sessionStorage.setItem("source", source);
    return source;
  } catch {
    return "direct";
  }
}

/** Opening the site once with ?me=1 stops counting your own visits on that browser. */
function isOwner() {
  try {
    if (new URLSearchParams(window.location.search).has("me")) localStorage.setItem("me", "1");
    return localStorage.getItem("me") === "1";
  } catch {
    return false;
  }
}

function send(name: "view" | "contact", path: string) {
  if (isOwner()) return;
  navigator.sendBeacon?.("/api/event", JSON.stringify({ name, path, source: visitSource() }));
}

/** Counts page views and taps on contact links. No cookies, and nothing that identifies the visitor. */
export function Track() {
  const path = usePathname();

  useEffect(() => {
    if (path === "/admin") return;
    send("view", path);
    // The phone numbers on preview pages belong to the sample business, not to us
    if (path.startsWith("/preview/")) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (link && CONTACT_LINKS.test(link.getAttribute("href") ?? "")) send("contact", path);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);

  return null;
}
