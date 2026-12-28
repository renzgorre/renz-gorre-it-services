"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "../Navbar";
import { call } from "./useAdmin";

export function SignIn({
  linkKey,
  onSignedIn,
  onLinkFailed,
}: {
  linkKey: string;
  onSignedIn: () => void;
  onLinkFailed: () => void;
}) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const used = useRef("");

  useEffect(() => {
    // The key works once, so it must not be sent twice
    if (!linkKey || used.current === linkKey) return;
    used.current = linkKey;
    call("POST", "session", { key: linkKey }).then(onSignedIn, (error: Error) => {
      setNote(error.message);
      onLinkFailed();
    });
  }, [linkKey, onSignedIn, onLinkFailed]);

  const ask = async () => {
    setBusy(true);
    setNote("");
    try {
      await call("POST", "link");
      setSent(true);
    } catch (error) {
      setNote((error as Error).message);
    }
    setBusy(false);
  };

  return (
    <div className="admin admin-center">
      <div className="signin">
        <LogoMark className="mark" />
        {linkKey ? (
          <h1>Signing you in…</h1>
        ) : sent ? (
          <>
            <h1>Check your inbox</h1>
            <p className="soft">Open the link on this device. It works once, for 15 minutes.</p>
            <button onClick={() => setSent(false)}>Send another</button>
          </>
        ) : (
          <>
            <h1>Your clients, payments and inquiries</h1>
            <p className="soft">There is no password. The sign-in link goes to your business inbox.</p>
            <button className="main" onClick={ask} disabled={busy}>
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
          </>
        )}
        <p role="alert" className="late">
          {note}
        </p>
      </div>
    </div>
  );
}
