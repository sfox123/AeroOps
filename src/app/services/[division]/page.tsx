import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import PageHero from "@/components/PageHero";
import Kicker from "@/components/Kicker";
import Notice from "@/components/Notice";
import FlightProfile from "@/components/FlightProfile";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import { divisions, getDivision } from "@/content/divisions";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return divisions.map((d) => ({ division: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[division]">) {
  const { division: slug } = await params;
  const d = getDivision(slug);
  if (!d) return {};
  return pageMetadata({ ...d.seo, path: `/services/${d.slug}/` });
}

export default async function DivisionPage({ params }: PageProps<"/services/[division]">) {
  const { division: slug } = await params;
  const d = getDivision(slug);
  if (!d) notFound();

  const pages = d.services.filter((s) => s.hasPage);
  const sections = d.services.filter((s) => !s.hasPage);
  const isSeaplane = d.key === "seaplane";
  const isTraining = d.key === "training";

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services/" },
          { label: d.name, href: `/services/${d.slug}/` },
        ]}
        title={d.name}
        lede={d.summary}
        mode={isSeaplane ? "water" : "chart"}
        animate={isSeaplane}
        doc={[
          { label: "Division", value: d.code },
          { label: "Services", value: String(d.services.length).padStart(2, "0") },
          { label: "Rev", value: "01" },
          { label: "Effective", value: site.legal.lastUpdated.toUpperCase() },
        ]}
      />

      {/* Introduction + who we support */}
      <section className="section" aria-labelledby="intro">
        <div className="container split">
          <div className="stack">
            <Kicker no="01">Division overview</Kicker>
            <h2 id="intro">What this division covers</h2>
            <Photo slot={d.key} ratio="4 / 3" />
          </div>
          <div className="measure">
            {d.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "lede" : undefined} style={i === 0 ? { color: "var(--graphite)" } : undefined}>
                {p}
              </p>
            ))}
            <h3 style={{ marginTop: 40 }}>Who we support</h3>
            <ul className="chips" aria-label="Who we support">
              {d.audiences.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            {isTraining && (
              <div style={{ marginTop: 32 }}>
                <Notice title={d.noticeTitle}>
                  <p>{d.notice}</p>
                  {d.secondaryNotice && <p>{d.secondaryNotice}</p>}
                </Notice>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section section--cloud" aria-labelledby="services">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="02">Services</Kicker>
              <h2 id="services">{isTraining ? "Training and learning services" : "Our services"}</h2>
            </div>
            <p className="lede">
              {pages.length > 0
                ? "Priority services have their own pages. Every other service is set out below with its scope and deliverables."
                : "Each service is developed around your organisation, your operation and the applicable requirements."}
            </p>
          </div>

          {pages.length > 0 && (
            <div className={`cards ${pages.length === 4 ? "cards--4" : "cards--3"}`} style={{ marginBottom: 56 }}>
              {pages.map((s, i) => (
                <article className="card card--link" key={s.slug}>
                  <div className="card__top">
                    <span className="card__code">
                      {d.code}.{String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3>
                    <Link className="stretched" href={`/services/${d.slug}/${s.slug}/`}>
                      {s.name}
                    </Link>
                  </h3>
                  <p>{s.short}</p>
                </article>
              ))}
            </div>
          )}

          {isTraining ? (
            <div className="cards cards--3">
              {sections.map((s, i) => (
                <article className="card" key={s.slug} id={s.slug}>
                  <span className="card__code">
                    {d.code}.{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <div className="card__foot">
                    <Link href={`/contact/?service=${s.slug}`} className="link-arrow">
                      Enquire <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div>
              {sections.map((s, i) => (
                <details className="svc-acc" key={s.slug} id={s.slug}>
                  <summary>
                    <span className="svc-acc__no">
                      {d.code}.{String(pages.length + i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <h3>{s.name}</h3>
                      <p>{s.short}</p>
                    </span>
                    <Plus className="svc-acc__chev" size={24} strokeWidth={1.5} aria-hidden="true" />
                  </summary>
                  <div className="svc-acc__body">
                    {s.overview ? (
                      <>
                        <p className="svc-acc__overview">{s.overview}</p>
                        {s.problems && (
                          <div>
                            <h4>Client problems addressed</h4>
                            <ul className="bullets">{s.problems.map((x) => <li key={x}>{x}</li>)}</ul>
                          </div>
                        )}
                        {s.scope && (
                          <div>
                            <h4>Scope of services</h4>
                            <ul className="bullets">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
                          </div>
                        )}
                        {s.deliverables && (
                          <div>
                            <h4>Typical deliverables</h4>
                            <ul className="bullets">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
                          </div>
                        )}
                      </>
                    ) : null}
                    <div className="svc-acc__foot">
                      <Link href={`/contact/?service=${s.slug}`} className="btn btn--outline btn--sm">
                        Discuss {s.name}
                      </Link>
                      {s.note && <p className="svc-acc__note">{s.note}</p>}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          )}
          {!isTraining && (
            <p className="mono" style={{ marginTop: 24, color: "var(--slate)" }}>
              Each engagement follows the process below: enquiry, scoping, delivery and support.
            </p>
          )}
        </div>
      </section>

      {isSeaplane && (
        <section className="feature-band" aria-label="Water aerodrome operations" style={{ paddingBlock: 56 }}>
          <div className="container">
            <Photo slot="seaplaneMid" ratio="21 / 8" sizes="100vw" />
          </div>
        </section>
      )}

      {/* Engagement process */}
      <section className="section" aria-labelledby="process">
        <div className="container">
          <div className="section-head">
            <Kicker no="03">Engagement process</Kicker>
            <h2 id="process">How we work with you</h2>
          </div>
          <FlightProfile />
        </div>
      </section>

      {/* Notice */}
      {!isTraining && (
        <section className="section section--cloud" style={{ paddingBlock: 56 }} aria-label={d.noticeTitle}>
          <div className="container">
            <Notice title={d.noticeTitle}>
              <p>{d.notice}</p>
            </Notice>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Discuss Your ${d.shortName} Requirements`}
        text={`Tell us about your operation and timeline. We will respond within ${site.contact.responseTime} to arrange an initial discussion.`}
        service={d.key}
        serviceName={d.name}
      />
    </>
  );
}
