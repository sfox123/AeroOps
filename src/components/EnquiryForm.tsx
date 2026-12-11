"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, Lock } from "lucide-react";
import { ENQUIRY_SERVICES, resolveServiceParam } from "@/content/divisions";
import { CONTACT_METHODS, validateEnquiry, type EnquiryInput, type FieldErrors } from "@/lib/enquiry";
import { trackEvent } from "./Consent";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: (id?: string) => void };
  }
}

export default function EnquiryForm({ countries }: { countries: string[] }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const [service, setService] = useState<string>("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  // Pre-select the service from ?service= (brief F-03). Read after hydration so the
  // whole form stays in the static HTML (no layout shift, works before JS loads).
  useEffect(() => {
    const sync = () => {
      const pre = resolveServiceParam(new URLSearchParams(window.location.search).get("service"));
      if (!pre) return;
      setService(pre.value);
      if (pre.topic) setDescription((d) => (d.trim() && !d.startsWith("Regarding ") ? d : `Regarding ${pre.topic}: `));
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
    first?.focus();
  }, [errors]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const input: EnquiryInput = {
      name: String(fd.get("name") ?? ""),
      organisation: String(fd.get("organisation") ?? ""),
      email: String(fd.get("email") ?? ""),
      telephone: String(fd.get("telephone") ?? ""),
      country: String(fd.get("country") ?? ""),
      service: String(fd.get("service") ?? ""),
      description: String(fd.get("description") ?? ""),
      contactMethod: String(fd.get("contactMethod") ?? ""),
      privacy: fd.get("privacy") === "on",
      updates: fd.get("updates") === "on",
      website: String(fd.get("website") ?? ""),
      turnstileToken: String(fd.get("cf-turnstile-response") ?? "") || undefined,
    };
    const errs = validateEnquiry(input);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: FieldErrors; message?: string };
      if (res.ok && json.ok) {
        trackEvent("enquiry_submit", { service: input.service });
        router.push("/contact/thank-you/");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.message ?? "Sorry, your enquiry could not be sent. Please try again or contact us directly.");
      setStatus("error");
      window.turnstile?.reset();
    } catch {
      setServerMsg("Sorry, your enquiry could not be sent. Please check your connection or contact us directly.");
      setStatus("error");
    }
  }

  const err = (k: keyof EnquiryInput) =>
    errors[k] ? (
      <p className="field-error" id={`${k}-error`}>
        <AlertCircle size={16} strokeWidth={1.5} aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof EnquiryInput, hint?: string) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": [errors[k] ? `${k}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-describedby="form-req-note">
      <p id="form-req-note" className="hint mono" style={{ margin: 0 }}>
        Fields marked “required” must be completed.
      </p>

      <div className="form-row">
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor="name">
            Full name<span className="req">required</span>
          </label>
          <input id="name" name="name" className="input" autoComplete="name" required {...a11y("name")} />
          {err("name")}
        </div>
        <div className="field" data-invalid={!!errors.organisation}>
          <label htmlFor="organisation">
            Organisation (or ‘Individual’)<span className="req">required</span>
          </label>
          <input id="organisation" name="organisation" className="input" autoComplete="organization" required {...a11y("organisation")} />
          {err("organisation")}
        </div>
      </div>

      <div className="form-row">
        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor="email">
            Business email<span className="req">required</span>
          </label>
          <input id="email" name="email" type="email" className="input" autoComplete="email" required {...a11y("email")} />
          {err("email")}
        </div>
        <div className="field" data-invalid={!!errors.telephone}>
          <label htmlFor="telephone">Telephone number</label>
          <input id="telephone" name="telephone" type="tel" className="input" autoComplete="tel" {...a11y("telephone", "tel-hint")} />
          <span className="hint" id="tel-hint">
            International format, for example +94 77 123 4567
          </span>
          {err("telephone")}
        </div>
      </div>

      <div className="form-row">
        <div className="field" data-invalid={!!errors.country}>
          <label htmlFor="country">
            Country<span className="req">required</span>
          </label>
          <select id="country" name="country" className="select" defaultValue="" required {...a11y("country")}>
            <option value="" disabled>
              Choose a country
            </option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {err("country")}
        </div>
        <div className="field" data-invalid={!!errors.service}>
          <label htmlFor="service">
            Required service<span className="req">required</span>
          </label>
          <select
            id="service"
            name="service"
            className="select"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
            {...a11y("service")}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {ENQUIRY_SERVICES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {err("service")}
        </div>
      </div>

      <div className="field" data-invalid={!!errors.description}>
        <label htmlFor="description">
          Project description<span className="req">required</span>
        </label>
        <span className="hint" id="desc-hint">
          Briefly describe your operation, requirement and timeline. Please do not include confidential documents.
        </span>
        <textarea
          id="description"
          name="description"
          className="textarea"
          minLength={20}
          maxLength={2000}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          {...a11y("description", "desc-hint desc-count")}
        />
        <span className="counter" id="desc-count" aria-live="polite">
          {description.trim().length} / 2,000 characters (minimum 20)
        </span>
        {err("description")}
      </div>

      <fieldset className="field" data-invalid={!!errors.contactMethod} aria-describedby={errors.contactMethod ? "contactMethod-error" : undefined}>
        <legend>
          Preferred contact method<span className="req">required</span>
        </legend>
        <div className="radios">
          {CONTACT_METHODS.map((m, i) => (
            <label className="radio" key={m}>
              <input type="radio" name="contactMethod" value={m} defaultChecked={i === 0} />
              <span>{m}</span>
            </label>
          ))}
        </div>
        {err("contactMethod")}
      </fieldset>

      <div className="field" data-invalid={!!errors.privacy}>
        <label className="check">
          <input type="checkbox" name="privacy" required {...a11y("privacy")} />
          <span>
            I agree to AeroOps Solutions processing my details to respond to this enquiry, as described in the{" "}
            <a href="/privacy-policy/" target="_blank" rel="noopener">
              Privacy Policy
            </a>
            . <span className="req">required</span>
          </span>
        </label>
        {err("privacy")}
      </div>

      {/* Phase 2 newsletter: separate, unticked by default (brief 14.3). Hidden until a newsletter exists. */}
      <input type="hidden" name="updates" value="" />

      {/* Honeypot */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {TURNSTILE_SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-appearance="interaction-only" />
        </>
      )}

      {status === "error" && serverMsg && (
        <div className="form-status form-status--error" role="alert">
          {serverMsg}
        </div>
      )}

      <div>
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <p className="form-note">
        <Lock size={18} strokeWidth={1.5} aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 3 }} />
        <span>
          Please do not include confidential operational documents in this form. If needed, we will arrange a secure
          method of exchange and can sign a non-disclosure agreement first.
        </span>
      </p>
    </form>
  );
}
