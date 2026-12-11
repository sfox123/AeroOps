import { ENQUIRY_SERVICES } from "@/content/divisions";

export const CONTACT_METHODS = ["Email", "Telephone", "WhatsApp"] as const;

export type EnquiryInput = {
  name: string;
  organisation: string;
  email: string;
  telephone: string;
  country: string;
  service: string;
  description: string;
  contactMethod: string;
  privacy: boolean;
  updates: boolean;
  website: string; // honeypot
  turnstileToken?: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared client + server validation (brief 17.1). Messages are text, not colour alone. */
export function validateEnquiry(v: EnquiryInput): FieldErrors {
  const e: FieldErrors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  if (!v.organisation.trim()) e.organisation = "Please enter your organisation, or 'Individual'.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid business email address.";
  if (v.telephone && !/^\+?[\d\s()-]{7,20}$/.test(v.telephone.trim()))
    e.telephone = "Please use international format, for example +94 77 123 4567.";
  if (!v.country) e.country = "Please choose your country.";
  if (!ENQUIRY_SERVICES.some((s) => s.value === v.service)) e.service = "Please choose the service you need.";
  const len = v.description.trim().length;
  if (len < 20) e.description = "Please describe your requirement in at least 20 characters.";
  else if (len > 2000) e.description = "Please keep your description under 2,000 characters.";
  if (!CONTACT_METHODS.includes(v.contactMethod as (typeof CONTACT_METHODS)[number]))
    e.contactMethod = "Please choose how you would like us to contact you.";
  if (!v.privacy) e.privacy = "Please agree to the processing of your details so we can respond.";
  return e;
}

export function serviceLabel(value: string) {
  return ENQUIRY_SERVICES.find((s) => s.value === value)?.label ?? value;
}
