"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/content/site";

/** Mobile-only floating WhatsApp button; hidden while the cookie notice is open. */
export default function WhatsAppFab() {
  const href = whatsappHref();
  const [consentOpen, setConsentOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setConsentOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener("aeroops:consent-visible", on);
    return () => window.removeEventListener("aeroops:consent-visible", on);
  }, []);
  if (!href || consentOpen) return null;
  return (
    <a className="wa-fab" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" data-track="whatsapp_click">
      <MessageCircle size={24} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
