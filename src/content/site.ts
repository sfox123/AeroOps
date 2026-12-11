/**
 * Global site configuration.
 *
 * Anything in [SQUARE BRACKETS AND CAPITALS] is a placeholder from the brief.
 * The brief's rule: a placeholder must never be published. Run
 * `npm run check:placeholders` before going live; it lists every one left.
 */

export const site = {
  name: "AeroOps Solutions",
  shortName: "AeroOps",
  tagline: "Aviation Expertise. Operational Excellence.",
  positioning:
    "Aviation Operations | Regulatory Compliance | Training | Seaplane & Water Aerodrome Consultancy",
  description:
    "Specialist aviation consultancy for operations manuals, regulatory compliance, training and seaplane and water aerodrome projects. Based in Sri Lanka, working internationally.",

  /** Used for canonical URLs, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  domainPlaceholder: "[DOMAIN NAME]",

  contact: {
    email: "[BUSINESS EMAIL]",
    telephone: "[TELEPHONE]", // +94 format, e.g. +94 77 123 4567
    whatsapp: "[WHATSAPP NUMBER]", // digits incl. country code, e.g. 94771234567
    city: "[CITY]",
    country: "Sri Lanka",
    hours: "[BUSINESS HOURS]",
    responseTime: "[ONE / TWO] business days",
  },

  legal: {
    registered: "[REGISTERED COMPANY NAME AND NUMBER]",
    lastUpdated: "11 December 2026",
  },

  social: {
    linkedin: "[LINKEDIN URL]",
  },

  founder: {
    name: "[FOUNDER NAME]",
    title: "[FOUNDER TITLE]",
    purpose: "[FOUNDER'S STATED PURPOSE, ONE SENTENCE]",
    years: "[NUMBER]",
    areas: "[VERIFIED AREAS, e.g. flight operations, dispatch, training, seaplane operations]",
    experience: [
      "[VERIFIED ROLE OR AREA OF EXPERIENCE]",
      "[VERIFIED ROLE OR AREA OF EXPERIENCE]",
      "[VERIFIED AIRCRAFT TYPES OR OPERATIONAL ENVIRONMENTS, IF APPLICABLE]",
    ],
    qualifications: "[VERIFIED QUALIFICATIONS ONLY, WITH ISSUING BODY]",
  },
} as const;

export const PLACEHOLDER_RE = /\[[A-Z][A-Z0-9 ,/'’.+&()-]*(?:,? ?e\.g\.[^\]]*)?\]/g;

/** True when a config value has been filled in with a real value. */
export function isSet(value: string | undefined | null): value is string {
  return !!value && !/^\s*\[.*\]\s*$/.test(value);
}

export function whatsappHref(message = "Hello AeroOps Solutions, I would like to discuss your services.") {
  if (!isSet(site.contact.whatsapp)) return null;
  const digits = site.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function telHref() {
  if (!isSet(site.contact.telephone)) return null;
  return `tel:${site.contact.telephone.replace(/[^\d+]/g, "")}`;
}

export function mailHref() {
  if (!isSet(site.contact.email)) return null;
  return `mailto:${site.contact.email}`;
}

export const nav = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/", hasDivisions: true },
  { label: "Digital Solutions", href: "/digital-solutions/" },
  // Insights is Phase 2. Uncomment when the Knowledge Centre exists.
  // { label: "Insights", href: "/insights/" },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Cookies", href: "/cookies/" },
  { label: "Intellectual Property", href: "/intellectual-property/" },
] as const;
