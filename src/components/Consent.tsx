"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

/**
 * Cookie notice + consent (brief F-09/F-10). Analytics (Vercel Web Analytics,
 * cookieless) only loads after "Accept". Conversion events are sent for
 * elements with data-track: email_click, phone_click, whatsapp_click, plus
 * enquiry_submit from the form.
 */
const KEY = "aeroops-consent-v1";
type Choice = "granted" | "denied" | null;

export function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(KEY) !== "granted") return;
  track(name, props);
}

export default function Consent() {
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(KEY) as Choice;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after hydration
    setChoice(stored);
    setOpen(!stored);
    const reopen = () => setOpen(true);
    window.addEventListener("aeroops:consent-open", reopen);
    return () => window.removeEventListener("aeroops:consent-open", reopen);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("aeroops:consent-visible", { detail: open }));
  }, [open]);

  useEffect(() => {
    if (choice !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track!, { path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  const decide = (c: Exclude<Choice, null>) => {
    localStorage.setItem(KEY, c);
    setChoice(c);
    setOpen(false);
  };

  return (
    <>
      {choice === "granted" && <Analytics />}
      {open && (
        <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
          <h2 id="consent-title">Cookie notice</h2>
          <p>
            We use privacy-respecting analytics to understand which pages help visitors, only if you agree. Strictly
            necessary storage keeps the site working. See our <Link href="/cookies/">Cookie Notice</Link>.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn--light btn--sm" onClick={() => decide("granted")}>
              Accept analytics
            </button>
            <button type="button" className="btn btn--ghost-light btn--sm" onClick={() => decide("denied")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
