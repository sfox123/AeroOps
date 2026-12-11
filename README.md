# AeroOps Solutions website

Next.js 16 (App Router, TypeScript) build of the AeroOps Solutions Website Development Brief v1.0, designed to deploy on Vercel.

## Art direction: "Operational Chart"

The brief asks for "a well-edited technical report brought to life". This build takes that literally:

- **Live chart hero.** A WebGL2 contour field (isobars / bathymetry) in the brand navy, with a slow "pressure system" that follows the pointer. An approach path is drawn across it, and its four waypoints are the engagement steps (Enquiry → Scoping → Delivery → Support).
- **Document-control voice.** Pages carry manual-style metadata (Doc `AO-D1-04`, Rev 01, § numbering), the capabilities list is set out as a manual index with dotted leaders, and deliverables are a numbered checklist.
- **Seaplane differentiator.** The water variant of the shader (ripple rings from a dock point) runs on the seaplane band and hub, and the division card has its own treatment.
- **Market sequence map.** A dot-matrix map built from Natural Earth data, with routes from Sri Lanka to the business plan's markets. The wording talks about focus, never about clients.
- **Flight-profile process.** The engagement process is drawn as take-off, top of climb, cruise and landing.
- **Type and colour.** IBM Plex Sans and IBM Plex Mono (two families, four weights, self-hosted through `next/font`), on the brief's palette with one extra light steel (`#9cc3e6`) used only on navy.

## Run

```bash
npm install
cp .env.example .env.local   # optional locally; the form logs to the console in dev
npm run dev
```

Other commands: `npm run build`, `npm run lint`, `npm run typecheck`, and `npm run check:placeholders`, which lists every `[PLACEHOLDER]` that is left and fails while any remain. Run it before launch.

## Deploy to Vercel

1. Push this folder to a GitHub repository, then use **Import Project** in Vercel. The framework preset is detected automatically.
2. Add the environment variables from `.env.example` under Project → Settings → Environment Variables.
3. Add the custom domain. Only the **Production** environment is indexable; previews send `Disallow: /`.

## Where to edit content

| What | File |
| --- | --- |
| Contact details, founder, registered name, response time | `src/content/site.ts` |
| Divisions and services (copy from brief §8) | `src/content/divisions.ts` |
| Photography (paths + alt + licence record) | `src/content/images.ts` → files in `public/images/` |
| Legal pages (outlines, need legal review) | `src/content/legal.ts` |

Placeholders render with a dashed outline so they are obvious on preview deployments.

## Brief coverage

- All 21 Phase 1 pages plus `/services/` and a 404, at the brief's URLs (with trailing slashes).
- Every service page and section follows the six-element template.
- `?service=` pre-selects the enquiry form, and each service slug maps to its division.
- Enquiry form: client and server validation, honeypot, optional Turnstile, notification with reply-to, auto-reply, optional webhook storage, then a redirect to the thank-you page.
- The WhatsApp `wa.me` link has a pre-filled message, and the floating button shows on mobile only. Phone and email links are click-to-call and click-to-email.
- Cookie notice. Analytics (Vercel Web Analytics) loads only after consent and tracks the conversion events `enquiry_submit`, `whatsapp_click`, `email_click` and `phone_click`.
- SEO: per-page titles and descriptions from §12.2, canonical URLs, sitemap, robots, Open Graph image (1200×630), and JSON-LD for ProfessionalService, BreadcrumbList and Service.
- Security headers: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy.
- Accessibility: `lang="en-GB"`, skip link, one H1 per page, visible labels, text errors, reduced-motion support, and 44px tap targets.

## Known issues

- An unknown slug under `/services/…` shows the 404 page but returns HTTP 200 with `noindex`. This happens because of how Cache Components streams responses.
- In-memory rate limiting on the form is best effort only, because serverless instances do not share memory. Turnstile is the real spam control.
