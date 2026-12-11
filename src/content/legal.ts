/**
 * Legal page content: outlines from brief section 14, NOT legal advice.
 * The founder must have final texts reviewed by a Sri Lankan legal adviser
 * before launch. [LEGAL REVIEW: PENDING]
 */
export type LegalSection = { id: string; title: string; body: (string | string[])[] };
export type LegalPage = { slug: string; title: string; seoTitle: string; description: string; intro: string; sections: LegalSection[] };

export const legalPages: Record<string, LegalPage> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | AeroOps Solutions",
    description: "How AeroOps Solutions collects, uses and protects personal data submitted through this website, email and WhatsApp.",
    intro:
      "This policy explains how AeroOps Solutions handles personal data. It is written to meet Sri Lanka's Personal Data Protection Act, No. 9 of 2022, and GDPR-style good practice for international visitors. [LEGAL REVIEW: PENDING]",
    sections: [
      { id: "controller", title: "Who we are", body: ["The data controller is [REGISTERED COMPANY NAME AND NUMBER], trading as AeroOps Solutions, [BUSINESS ADDRESS / CITY], Sri Lanka. Contact: [BUSINESS EMAIL]."] },
      {
        id: "data",
        title: "Data we collect",
        body: [
          [
            "Enquiry form: name, organisation, business email, telephone (optional), country, required service, project description and preferred contact method.",
            "Email, telephone and WhatsApp: the details and content you choose to send us.",
            "Analytics, only with your consent: anonymised usage data such as pages viewed, referrer, device type and country.",
            "Strictly necessary storage: your cookie choice, kept in your browser.",
          ],
        ],
      },
      {
        id: "purposes",
        title: "Purposes and lawful basis",
        body: [
          [
            "To respond to your enquiry and prepare a proposal: your request and our legitimate interest in responding.",
            "To deliver an engagement: performance of a contract.",
            "To understand how the website is used: your consent, which you can withdraw at any time.",
            "To meet legal and accounting obligations: legal obligation.",
          ],
        ],
      },
      { id: "retention", title: "Retention", body: ["Enquiries are kept for 24 months unless a contract follows, in which case records are kept for the period required by the contract and applicable law. Analytics data is retained in aggregated form."] },
      {
        id: "processors",
        title: "Third-party processors",
        body: [
          "We use carefully selected service providers who process data on our behalf:",
          [
            "Website hosting: Vercel Inc. (United States, global edge network).",
            "Email delivery for form notifications: [EMAIL PROVIDER, e.g. Resend].",
            "Spam protection: Cloudflare Turnstile.",
            "Analytics (with consent): Vercel Web Analytics.",
            "Messaging: WhatsApp (Meta Platforms), if you choose to contact us that way.",
            "Business email: [BUSINESS EMAIL PROVIDER].",
          ],
        ],
      },
      { id: "transfers", title: "International transfers", body: ["Some providers process data outside Sri Lanka. Where this happens we rely on the provider's contractual and security safeguards."] },
      { id: "security", title: "Security", body: ["The website is served over HTTPS with security headers. Please do not send confidential operational documents through the form; we will agree a secure method of exchange and can sign a non-disclosure agreement first."] },
      {
        id: "rights",
        title: "Your rights",
        body: [
          "You may ask to access, correct, update or delete your personal data, withdraw consent, object to processing or ask for processing to be restricted. To make a request, contact [BUSINESS EMAIL]. We will respond within the period required by law.",
        ],
      },
      { id: "changes", title: "Changes to this policy", body: ["We will update this page when our practices change and show the date of the latest revision."] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Notice",
    seoTitle: "Cookie Notice | AeroOps Solutions",
    description: "The cookies and similar technologies used on the AeroOps Solutions website and how to change your consent.",
    intro: "This notice explains the storage technologies used on this website and how to control them. [LEGAL REVIEW: PENDING]",
    sections: [
      {
        id: "categories",
        title: "Categories",
        body: [
          [
            "Strictly necessary: browser storage that remembers your cookie choice. This cannot be switched off.",
            "Analytics: Vercel Web Analytics, a cookieless, privacy-focused tool. It loads only after you select “Accept analytics”.",
            "Marketing: none.",
          ],
        ],
      },
      { id: "tools", title: "Tools in use", body: [["Vercel Web Analytics (analytics, consent required).", "Cloudflare Turnstile (spam protection on the enquiry form, strictly necessary for security)."]] },
      { id: "change", title: "Changing your consent", body: ["Use “Cookie settings” in the website footer at any time to change your choice."] },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Use",
    seoTitle: "Terms of Use | AeroOps Solutions",
    description: "The terms that apply to your use of the AeroOps Solutions website.",
    intro: "By using this website you agree to these terms. [LEGAL REVIEW: PENDING]",
    sections: [
      { id: "use", title: "Use of the website", body: ["You may use this website for lawful purposes connected with learning about and engaging AeroOps Solutions' services."] },
      { id: "accuracy", title: "Accuracy of information", body: ["We take care to keep information accurate and current, but the content is general and may change without notice."] },
      { id: "advice", title: "No professional advice", body: ["Browsing this website does not create a consultancy relationship and its content is not professional advice for your operation. Advice is given only under an agreed engagement."] },
      { id: "links", title: "Links to third-party sites", body: ["Links to other websites, including official regulatory sources, are provided for convenience. We are not responsible for their content."] },
      { id: "liability", title: "Limitation of liability", body: ["To the extent permitted by law, AeroOps Solutions is not liable for any loss arising from use of, or reliance on, this website."] },
      { id: "law", title: "Governing law", body: ["These terms are governed by the laws of Sri Lanka."] },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Consultancy Disclaimer",
    seoTitle: "Consultancy Disclaimer | AeroOps Solutions",
    description: "AeroOps Solutions is an independent consultancy. Regulatory acceptance and approval decisions rest with the relevant authority.",
    intro: "Please read this disclaimer before relying on any AeroOps Solutions service or resource. [LEGAL REVIEW: PENDING]",
    sections: [
      { id: "independent", title: "Independent consultancy", body: ["AeroOps Solutions is an independent consultancy. Regulatory acceptance and approval decisions rest solely with the relevant civil aviation authority."] },
      { id: "approval", title: "No guarantee of approval or compliance", body: ["Our deliverables are prepared to support, but do not guarantee, regulatory acceptance, approval or compliance. The client remains responsible for its operation and its compliance with applicable requirements."] },
      { id: "affiliation", title: "No affiliation", body: ["AeroOps Solutions is not affiliated with or endorsed by the Civil Aviation Authority of Sri Lanka (CAASL), ICAO or any other authority unless stated with documented authorisation."] },
      { id: "training", title: "Educational resources", body: ["Our educational resources are not approved training and do not by themselves lead to any licence, rating or certificate."] },
      { id: "certification", title: "Engineering, environmental and hydrographic work", body: ["We do not provide engineering, environmental or hydrographic certification. Where these are required, we coordinate with appropriately qualified specialists appointed by the client."] },
    ],
  },
  "intellectual-property": {
    slug: "intellectual-property",
    title: "Intellectual Property and Confidentiality",
    seoTitle: "Intellectual Property and Confidentiality | AeroOps",
    description: "Ownership of website content, third-party materials and client deliverables, and our confidentiality commitment.",
    intro: "This page sets out who owns what, and how we protect client information. [LEGAL REVIEW: PENDING]",
    sections: [
      { id: "content", title: "Website content", body: ["Website content is © AeroOps Solutions. It may not be reproduced without permission."] },
      { id: "third-party", title: "Third-party material", body: ["Third-party trademarks and regulatory documents belong to their respective owners. We link to official sources rather than reproducing them."] },
      { id: "deliverables", title: "Client deliverables", body: ["Ownership and use of client deliverables are governed by the individual engagement contract."] },
      { id: "confidentiality", title: "Confidentiality", body: ["Client information is used only for the agreed purpose, stored securely and not disclosed to third parties without consent. We are willing to sign a non-disclosure agreement before any confidential information is shared."] },
    ],
  },
};
