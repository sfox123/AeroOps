import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ClipboardCheck,
  FileStack,
  GraduationCap,
  Handshake,
  Layers,
  Lock,
  Plane,
  Sailboat,
  ShieldCheck,
  Target,
} from "lucide-react";
import ChartField from "@/components/ChartField";
import HeroApproach from "@/components/HeroApproach";
import Kicker from "@/components/Kicker";
import Reveal from "@/components/Reveal";
import FlightProfile from "@/components/FlightProfile";
import MarketsSection from "@/components/MarketsSection";
import Photo from "@/components/Photo";
import CtaBand from "@/components/CtaBand";
import LiveClock from "@/components/LiveClock";
import JsonLd from "@/components/JsonLd";
import { divisions, homeDivisionSummaries, digitalDivision, resolveRef } from "@/content/divisions";
import { site, isSet } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AeroOps Solutions | Aviation Consultancy in Sri Lanka",
  description:
    "Specialist aviation consultancy for operations manuals, regulatory compliance, training and seaplane and water aerodrome projects. Based in Sri Lanka, working internationally.",
  path: "/",
});

const WHY = [
  { icon: Plane, title: "Aviation-only focus", text: "We work exclusively in aviation operations, safety, training and aerodromes." },
  { icon: Sailboat, title: "Seaplane and water aerodrome specialism", text: "A dedicated capability for one of aviation's most specialised operating environments." },
  { icon: Layers, title: "Tailored, not templated", text: "Documents are built around your operation, not copied from another operator." },
  { icon: ClipboardCheck, title: "Authority-ready structure", text: "Content is organised to support your submission and review process with your regulator." },
  { icon: Lock, title: "Confidential by default", text: "Client documents and operational data are handled under strict confidentiality." },
  { icon: Target, title: "Clear scope and deliverables", text: "Every engagement starts with an agreed scope, timeline and list of deliverables." },
];

const CAPABILITIES: { name: string; ref?: string }[] = [
  { name: "Flight Operations Manuals (Parts A to D)", ref: "aviation-operations-compliance/flight-operations-manuals" },
  { name: "Safety Management System documentation", ref: "aviation-operations-compliance/sms-manuals" },
  { name: "Emergency Response Manuals", ref: "aviation-operations-compliance/emergency-response-manuals" },
  { name: "ATO Management Manuals", ref: "aviation-operations-compliance#ato-management-manuals" },
  { name: "Aerodrome and Water Aerodrome Manuals", ref: "aviation-operations-compliance/aerodrome-operations-manuals" },
  { name: "Aviation Security Programmes", ref: "aviation-operations-compliance#security-programmes" },
  { name: "VFR Route Manuals", ref: "aviation-operations-compliance#vfr-route-manuals" },
  { name: "SOPs and operational checklists", ref: "aviation-operations-compliance#sops-and-checklists" },
  { name: "Compliance gap assessments", ref: "aviation-operations-compliance/compliance-gap-assessments" },
  { name: "Operational risk assessments", ref: "seaplane-water-aerodrome/seaplane-risk-assessments" },
  { name: "Training programme and assessment design", ref: "aviation-training" },
  { name: "Document control and revision management", ref: "aviation-operations-compliance#document-control" },
];

const DIV_ICONS = { operations: ShieldCheck, training: GraduationCap, seaplane: Sailboat } as const;

function Ripples() {
  return (
    <svg className="ripples" viewBox="0 0 200 200" aria-hidden="true">
      {[18, 36, 54, 72, 90].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}

export default function Home() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absoluteUrl("/"),
    areaServed: ["Sri Lanka", "India", "Maldives", "Bangladesh", "Nepal", "Southeast Asia", "Middle East"],
    address: {
      "@type": "PostalAddress",
      addressCountry: "LK",
      ...(isSet(site.contact.city) ? { addressLocality: site.contact.city } : {}),
    },
    ...(isSet(site.contact.email) || isSet(site.contact.telephone)
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(isSet(site.contact.email) ? { email: site.contact.email } : {}),
            ...(isSet(site.contact.telephone) ? { telephone: site.contact.telephone } : {}),
          },
        }
      : {}),
    ...(isSet(site.social.linkedin) ? { sameAs: [site.social.linkedin] } : {}),
  };

  return (
    <>
      <JsonLd data={orgJsonLd} />

      {/* 1 · Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <ChartField mode="chart" animate />
        <HeroApproach />
        <div className="container hero__hud" aria-hidden="true">
          <span>
            <span className="dot" /> 07°52′N 080°46′E · SRI LANKA
          </span>
          <span className="hero__hud-right">
            SLST <LiveClock /> · UTC+05:30
          </span>
        </div>
        <div className="container hero__body">
          <div className="hero__content">
            <p className="hero__positioning">
              {site.positioning.split(" | ").map((p, i, arr) => (
                <Fragment key={p}>
                  <span>
                    {p}
                    {i < arr.length - 1 && <i aria-hidden="true">/</i>}
                  </span>
                  {i < arr.length - 1 && " "}
                </Fragment>
              ))}
            </p>
            <h1 id="hero-title">
              Specialist Aviation Consultancy for <em>Safe, Compliant</em> and Efficient Operations
            </h1>
            <p className="hero__tagline">{site.tagline}</p>
            <div className="btn-row">
              <Link href="/contact/" className="btn btn--light">
                Make an Enquiry <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link href="#services" className="btn btn--ghost-light">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="hero__strip">
            <p className="hero__strip-item">
              <span className="hero__strip-no">01</span>
              <span>
                <b>Aviation only</b>Flight operations, safety management, aerodromes, training and seaplane operations.
              </span>
            </p>
            <p className="hero__strip-item">
              <span className="hero__strip-no">02</span>
              <span>
                <b>Seaplane &amp; water aerodrome</b>A dedicated division for one of aviation&apos;s most specialised
                environments.
              </span>
            </p>
            <p className="hero__strip-item">
              <span className="hero__strip-no">03</span>
              <span>
                <b>Authority-ready documentation</b>Structured to support your submissions. The authority decides; we
                prepare and support.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2 · Introduction */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container split">
          <div>
            <Kicker no="01">Introduction</Kicker>
            <h2 id="intro-title">Practical Aviation Expertise, Delivered with Precision</h2>
          </div>
          <Reveal className="measure">
            <p className="lede" style={{ color: "var(--graphite)" }}>
              AeroOps Solutions is a specialist aviation consultancy supporting airlines, charter and seaplane operators,
              training organisations and aerodromes. We develop the operational manuals, safety and emergency
              documentation, training material and compliance evidence that operators need to run safe, efficient and
              well-documented operations.
            </p>
            <p>
              Based in Sri Lanka and working with clients internationally, we combine operational understanding with
              careful technical writing. Every deliverable is tailored to the client&apos;s aircraft, routes,
              organisation and applicable regulations, and structured to support the operator&apos;s engagement with its
              civil aviation authority.
            </p>
            <Link href="/about/" className="link-arrow">
              About AeroOps Solutions <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3 · Service divisions */}
      <section id="services" className="section section--cloud" aria-labelledby="divisions-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="02">Service divisions</Kicker>
              <h2 id="divisions-title">How We Support Aviation Organisations</h2>
            </div>
            <p className="lede">
              Three consultancy divisions and a supporting stream of digital products, each with its own scope,
              deliverables and process.
            </p>
          </div>
          <div className="cards cards--4">
            {divisions.map((d) => {
              const Icon = DIV_ICONS[d.key];
              const water = d.key === "seaplane";
              return (
                <article key={d.slug} className={`card card--link div-card ${water ? "div-card--water" : ""}`}>
                  {water && <Ripples />}
                  <div className="div-card__tab">
                    <span>{d.code} · DIVISION</span>
                    <span>{d.services.length} services</span>
                  </div>
                  <div className="div-card__icon">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3>
                    <Link href={`/services/${d.slug}/`} className="stretched">
                      {d.name}
                    </Link>
                  </h3>
                  <p>{homeDivisionSummaries[d.key]}</p>
                  <div className="card__foot">
                    <span className="link-arrow" aria-hidden="true">
                      Learn more <ArrowUpRight size={18} strokeWidth={1.5} />
                    </span>
                  </div>
                </article>
              );
            })}
            <article className="card card--link div-card">
              <div className="div-card__tab">
                <span>{digitalDivision.code} · DIGITAL</span>
                <span>8 categories</span>
              </div>
              <div className="div-card__icon">
                <FileStack size={24} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>
                <Link href="/digital-solutions/" className="stretched">
                  {digitalDivision.name}
                </Link>
              </h3>
              <p>{homeDivisionSummaries.digital}</p>
              <div className="card__foot">
                <span className="link-arrow" aria-hidden="true">
                  Learn more <ArrowUpRight size={18} strokeWidth={1.5} />
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4 · Why choose AeroOps */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <Kicker no="03">Why AeroOps</Kicker>
            <h2 id="why-title">Why Operators Choose AeroOps</h2>
          </div>
          <ul className="why">
            {WHY.map(({ icon: Icon, title, text }) => (
              <li className="why__item" key={title}>
                <Icon className="why__icon" size={26} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · Technical capabilities: a manual index */}
      <section className="section section--cloud" aria-labelledby="caps-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="04">Index of capabilities</Kicker>
              <h2 id="caps-title">Technical Capabilities</h2>
            </div>
            <p className="lede">The document and assessment types we prepare, set out the way a well-controlled manual would be.</p>
          </div>
          <ol className="toc">
            {CAPABILITIES.map((c, i) => {
              const r = c.ref ? resolveRef(c.ref) : undefined;
              const no = `${Math.floor(i / 4) + 1}.${String((i % 4) + 1).padStart(2, "0")}`;
              const inner = (
                <>
                  <span className="toc__no">{no}</span>
                  <span className="toc__name">{c.name}</span>
                  <span className="toc__lead" aria-hidden="true" />
                  <span className="toc__ref">{r ? r.division.code : "—"}</span>
                </>
              );
              return (
                <li key={c.name}>
                  {r ? (
                    <Link href={r.href} className="toc__row">
                      {inner}
                    </Link>
                  ) : (
                    <span className="toc__row">{inner}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6 · Seaplane feature band */}
      <section className="feature-band section" aria-labelledby="seaplane-title">
        <ChartField mode="water" animate origin={[0.82, 0.2]} />
        <div className="container feature-band__grid">
          <div>
            <Kicker no="05">Key differentiator</Kicker>
            <h2 id="seaplane-title">Seaplane and Water Aerodrome Expertise</h2>
            <p className="lede">
              Water-based aviation brings its own operational, safety and environmental demands. We support seaplane
              operators, resorts and water aerodrome developers in international markets, including India and the
              Maldives, with operational planning, manuals, emergency and security documentation, risk assessments and
              readiness reviews for water aerodromes.
            </p>
            <Link href="/services/seaplane-water-aerodrome/" className="btn btn--light">
              Explore Seaplane Consultancy <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <Photo slot="seaplaneBand" ratio="5 / 4" />
        </div>
      </section>

      {/* Markets: where we focus */}
      <section className="section section--navy" aria-labelledby="markets-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="06">Market sequence</Kicker>
              <h2 id="markets-title">Based in Sri Lanka, Working Internationally</h2>
            </div>
            <p className="lede">
              Work is adapted to each client&apos;s own State regulations. Seaplane and water aerodrome work is offered
              internationally, with India and the Maldives first.
            </p>
          </div>
          <MarketsSection />
        </div>
      </section>

      {/* 7 · Featured digital products */}
      <section className="section" aria-labelledby="products-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="07">Digital products</Kicker>
              <h2 id="products-title">Digital Tools for Aviation Professionals</h2>
            </div>
            <p className="lede">
              We are developing a range of practical digital resources, including document-control tools, training
              validity trackers, compliance templates and audit checklists.
            </p>
          </div>
          <div className="cards cards--3">
            {digitalDivision.categories.slice(0, 3).map(([title, text, fmt], i) => (
              <article className="card" key={title}>
                <div className="card__top">
                  <span className="card__code">
                    P-0{i + 1} · {fmt}
                  </span>
                  <span className="badge status-chip">Coming soon</span>
                </div>
                <BookOpen size={26} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--navy)" }} />
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="card__foot">
                  <Link href="/contact/?service=digital" className="link-arrow">
                    Register Your Interest <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Insights: hidden in Phase 1 (brief 7.2) */}

      {/* 9 · Engagement process */}
      <section className="section section--cloud" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="08">Engagement process</Kicker>
              <h2 id="process-title">How We Work</h2>
            </div>
            <p className="lede">
              Four phases, flown the same way on every engagement, from first conversation to support with the
              authority.
            </p>
          </div>
          <FlightProfile />
          <p className="mono" style={{ marginTop: 32, color: "var(--slate)", display: "flex", gap: 10, alignItems: "center" }}>
            <Handshake size={18} strokeWidth={1.5} aria-hidden="true" /> We are willing to sign a non-disclosure agreement
            before any confidential information is shared.
          </p>
        </div>
      </section>

      {/* 10 · CTA band and contact summary */}
      <CtaBand text="Whether you are preparing for certification, revising your manuals or planning a water aerodrome, we would be pleased to discuss your requirements in confidence." />
    </>
  );
}
