"use client";

export default function CookieSettingsButton() {
  return (
    <button type="button" className="footer-btn" onClick={() => window.dispatchEvent(new Event("aeroops:consent-open"))}>
      Cookie settings
    </button>
  );
}
