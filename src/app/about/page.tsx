import Link from "next/link";
import { ArrowUpRight, Eye, Compass } from "lucide-react";
import PageHero from "@/components/PageHero";
import Kicker from "@/components/Kicker";
import Notice from "@/components/Notice";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import { Ph } from "@/components/Ph";
import { divisions } from "@/content/divisions";
import { site, isSet } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About AeroOps Solutions | Specialist Aviation Consultancy",
  description:
    "Learn about AeroOps Solutions, an independent aviation consultancy supporting operators with documentation, compliance, training and seaplane expertise.",
  path: "/about/",
});

const VALUES = [
  ["Safety first", "Every recommendation is made with operational safety as the priority."],
  ["Integrity", "We are honest about scope, timelines and what we can and cannot provide."],
  ["Precision", "We value accuracy, consistency and traceability in every document."],
  ["Confidentiality", "We protect our clients' information and operational data."],
  ["Partnership", "We work with client teams so that the knowledge stays in their organisation."],
];

export default function About() {
  const f = site.founder;
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about/" }]}
        title="About AeroOps Solutions"
        lede="A specialist aviation consultancy providing operations, regulatory compliance, training and seaplane consultancy services."
        doc={[
          { label: "Established", value: "SRI LANKA" },
          { label: "Language", value: "EN-GB" },
          { label: "Status", value: "INDEPENDENT CONSULTANCY" },
        ]}
      />

      <section className="section" aria-labelledby="overview">
        <div className="container split">
          <div className="stack">
            <Kicker no="01">Company overview</Kicker>
            <h2 id="overview">Focused technical support, tailored to the operation</h2>
            <Photo slot="about" />
          </div>
          <div className="measure">
            <p className="lede" style={{ color: "var(--graphite)" }}>
              AeroOps Solutions is a specialist aviation consultancy providing operations, regulatory compliance, training
              and seaplane consultancy services. We were established in Sri Lanka to give aviation organisations access
              to focused technical support that is practical, well-structured and tailored to their operation.
            </p>
            <p>
              We are set up to serve established airlines, new operators, training organisations and aerodrome
              developers alike. We support them with the documentation, assessments and training resources that
              underpin safe and compliant operations, and we work alongside their teams rather than in place of them.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-label="Vision and mission">
        <div className="container cards cards--2">
          {[
            { icon: Eye, k: "Vision", t: "To become a recognised international specialist consultancy for aviation operational management, regulatory compliance, aviation training and seaplane operations." },
            { icon: Compass, k: "Mission", t: "To support aviation organisations in establishing safe, efficient, professionally documented and sustainable aviation operations through practical consultancy, technical expertise, training and digital solutions." },
          ].map(({ icon: Icon, k, t }) => (
            <div key={k} style={{ border: "1px solid var(--hair-dark)", borderRadius: 12, padding: 32 }}>
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--signal)" }} />
              <h2 style={{ marginTop: 20 }}>{k}</h2>
              <p className="lede">{t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="values">
        <div className="container">
          <div className="section-head">
            <Kicker no="02">Core values</Kicker>
            <h2 id="values">What we hold to</h2>
          </div>
          <ol className="toc" style={{ columns: 1 }}>
            {VALUES.map(([k, t], i) => (
              <li key={k}>
                <div className="toc__row" style={{ alignItems: "baseline", flexWrap: "wrap" }}>
                  <span className="toc__no">0{i + 1}</span>
                  <span className="toc__name" style={{ fontSize: "1.25rem", fontWeight: 600, color: "var(--navy)", minWidth: 220 }}>
                    {k}
                  </span>
                  <span style={{ flex: "1 1 320px", color: "var(--slate)" }}>{t}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cloud" aria-labelledby="philosophy">
        <div className="container split">
          <div>
            <Kicker no="03">Business philosophy</Kicker>
            <h2 id="philosophy">Documentation that describes how you really operate</h2>
          </div>
          <div className="measure">
            <p className="lede" style={{ color: "var(--graphite)" }}>
              Good aviation documentation is not paperwork for its own sake. It is how an organisation describes,
              controls and improves the way it operates.
            </p>
            <p>
              We write documents that crews, instructors and managers can use, that reflect what the operation actually
              does, and that are structured to support oversight by the relevant authority.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="caps">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="04">Technical capabilities</Kicker>
              <h2 id="caps">Across the operation</h2>
            </div>
            <p className="lede">
              Our work covers flight operations, safety management, emergency planning, aerodrome operations, aviation
              security, training development and seaplane operations. See our service divisions for full details.
            </p>
          </div>
          <div className="cards cards--3">
            {divisions.map((d) => (
              <article className="card card--link" key={d.slug}>
                <span className="card__code">{d.code}</span>
                <h3>
                  <Link href={`/services/${d.slug}/`} className="stretched">
                    {d.name}
                  </Link>
                </h3>
                <p>{d.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder profile: publish only verified information (brief 8.3) */}
      <section className="section section--cloud" aria-labelledby="founder">
        <div className="container split">
          <div className="stack">
            <Kicker no="05">Founder</Kicker>
            <div className="photo photo--pending" style={{ "--ratio": "1 / 1", maxWidth: 360 } as React.CSSProperties} role="img" aria-label="Founder photograph">
              <span className="photo__caption" aria-hidden="true">
                <b>Photograph pending</b>
                <span>[FOUNDER PHOTO]</span>
              </span>
            </div>
          </div>
          <div className="measure">
            <h2 id="founder">
              <Ph>{f.name}</Ph>
            </h2>
            <p className="mono" style={{ color: "var(--steel)" }}>
              <Ph>{`${f.title}, AeroOps Solutions`}</Ph>
            </p>
            <p>
              <Ph>{`${f.name} founded AeroOps Solutions to ${f.purpose} [He / She / They] [has / have] ${f.years} years of experience in ${f.areas}.`}</Ph>
            </p>
            <h3 style={{ marginTop: 32 }}>Professional experience and expertise</h3>
            <ul className="bullets">
              {f.experience.map((x, i) => (
                <li key={i}>
                  <Ph>{x}</Ph>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 20 }}>
              <strong>Qualifications and licences:</strong> <Ph>{f.qualifications}</Ph>
            </p>
            <p>
              {isSet(site.social.linkedin) ? (
                <a href={site.social.linkedin} className="link-arrow" target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : (
                <>
                  Connect: <Ph>{site.social.linkedin}</Ph>
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality">
        <div className="container split">
          <div>
            <Kicker no="06">Quality and confidentiality</Kicker>
            <h2 id="quality">Our commitment</h2>
          </div>
          <div className="measure stack">
            <p className="lede" style={{ color: "var(--graphite)", marginBottom: 0 }}>
              Every engagement follows a defined scope, structured review and documented revision control. Client
              information is used only for the agreed purpose, stored securely and not disclosed to third parties without
              consent. We are willing to sign a non-disclosure agreement before any confidential information is shared.
            </p>
            <Notice>
              <p>
                AeroOps Solutions is an independent consultancy. Regulatory acceptance and approval decisions rest solely
                with the relevant civil aviation authority.
              </p>
            </Notice>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
