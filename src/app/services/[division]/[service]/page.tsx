import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import FlightProfile from "@/components/FlightProfile";
import JsonLd from "@/components/JsonLd";
import { Ph } from "@/components/Ph";
import { divisions, getService, resolveRef } from "@/content/divisions";
import { site, whatsappHref } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return divisions.flatMap((d) =>
    d.services.filter((s) => s.hasPage).map((s) => ({ division: d.slug, service: s.slug })),
  );
}

export async function generateMetadata({ params }: PageProps<"/services/[division]/[service]">) {
  const { division, service } = await params;
  const found = getService(division, service);
  if (!found?.service.hasPage || !found.service.seo) return {};
  return pageMetadata({ ...found.service.seo, path: `/services/${division}/${service}/` });
}

export default async function ServicePage({ params }: PageProps<"/services/[division]/[service]">) {
  const { division: dSlug, service: sSlug } = await params;
  const found = getService(dSlug, sSlug);
  if (!found || !found.service.hasPage) notFound();
  const { division: d, service: s } = found;
  const index = d.services.filter((x) => x.hasPage).findIndex((x) => x.slug === s.slug) + 1;
  const docNo = `AO-${d.code}-${String(index).padStart(2, "0")}`;
  const related = (s.related ?? []).map(resolveRef).filter((r): r is NonNullable<typeof r> => !!r);
  const path = `/services/${d.slug}/${s.slug}/`;
  const wa = whatsappHref(`Hello AeroOps Solutions, I would like to discuss ${s.name}.`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.overview,
          serviceType: s.name,
          url: absoluteUrl(path),
          provider: { "@type": "ProfessionalService", name: site.name, url: absoluteUrl("/") },
          areaServed: d.key === "seaplane" ? ["India", "Maldives"] : ["Sri Lanka", "International"],
          category: d.name,
        }}
      />
      <PageHero
        crumbs={[
          { label: "Services", href: "/services/" },
          { label: d.name, href: `/services/${d.slug}/` },
          { label: s.name, href: path },
        ]}
        title={s.name}
        lede={s.short}
        mode={d.key === "seaplane" ? "water" : "chart"}
        doc={[
          { label: "Doc", value: docNo },
          { label: "Division", value: d.shortName.toUpperCase() },
          { label: "Rev", value: "01" },
        ]}
      />

      <section className="section">
        <div className="container svc-layout">
          <article>
            <section className="svc-section" aria-labelledby="overview">
              <span className="svc-section__no">§ 01</span>
              <div>
                <h2 id="overview">Service overview</h2>
                <p className="lede" style={{ color: "var(--graphite)" }}>
                  {s.overview}
                </p>
              </div>
            </section>

            <section className="svc-section" aria-labelledby="problems">
              <span className="svc-section__no">§ 02</span>
              <div>
                <h2 id="problems">Client problems addressed</h2>
                <ul className="bullets">{s.problems?.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </section>

            <section className="svc-section" aria-labelledby="scope">
              <span className="svc-section__no">§ 03</span>
              <div>
                <h2 id="scope">Scope of services</h2>
                <ul className="bullets">{s.scope?.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </section>

            <section className="svc-section" aria-labelledby="deliverables">
              <span className="svc-section__no">§ 04</span>
              <div>
                <h2 id="deliverables">Typical deliverables</h2>
                <ul className="checklist">
                  {s.deliverables?.map((x, i) => (
                    <li key={x}>
                      <span className="checklist__tick">
                        <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span>{x}</span>
                      <span className="checklist__ref">{`${docNo}/${String(i + 1).padStart(2, "0")}`}</span>
                    </li>
                  ))}
                </ul>
                {s.note && (
                  <p style={{ marginTop: 16, fontSize: "1rem", color: "var(--slate)" }}>
                    <strong>Note:</strong> {s.note}
                  </p>
                )}
              </div>
            </section>

            <section className="svc-section" aria-labelledby="process">
              <span className="svc-section__no">§ 05</span>
              <div>
                <h2 id="process">Project engagement process</h2>
                <FlightProfile />
              </div>
            </section>

            <section className="svc-section" aria-labelledby="enquire">
              <span className="svc-section__no">§ 06</span>
              <div>
                <h2 id="enquire">Discuss Your {s.name} Requirements</h2>
                <p>
                  <Ph>{`Tell us about your operation and timeline. We will respond within ${site.contact.responseTime} to arrange an initial discussion.`}</Ph>
                </p>
                <div className="btn-row">
                  <Link href={`/contact/?service=${s.slug}`} className="btn">
                    Make an Enquiry <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  {wa && (
                    <a href={wa} className="btn btn--outline" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">
                      WhatsApp Us
                    </a>
                  )}
                </div>
              </div>
            </section>
          </article>

          <aside className="svc-aside" aria-label="Related information">
            <div className="aside-box">
              <h2>Document control</h2>
              <table className="doc-table">
                <tbody>
                  <tr>
                    <th scope="row">Reference</th>
                    <td>{docNo}</td>
                  </tr>
                  <tr>
                    <th scope="row">Division</th>
                    <td>
                      <Link href={`/services/${d.slug}/`}>{d.name}</Link>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Format</th>
                    <td>Editable draft and final</td>
                  </tr>
                  <tr>
                    <th scope="row">NDA</th>
                    <td>Available before any confidential information is shared</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {related.length > 0 && (
              <div className="aside-box">
                <h2>Related services</h2>
                <ul>
                  {related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href}>
                        {r.label} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" style={{ flex: "0 0 auto" }} />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/about/">
                      About AeroOps Solutions <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" style={{ flex: "0 0 auto" }} />
                    </Link>
                  </li>
                </ul>
              </div>
            )}
            <div className="aside-box">
              <h2>Disclaimer</h2>
              <p>
                {d.key === "seaplane"
                  ? "We provide operational and documentation consultancy, not engineering, environmental or hydrographic certification."
                  : "We prepare and support; acceptance and approval remain the decision of the relevant civil aviation authority."}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
