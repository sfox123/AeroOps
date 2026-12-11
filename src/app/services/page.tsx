import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { divisions, digitalDivision } from "@/content/divisions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aviation Consultancy Services | AeroOps Solutions",
  description:
    "Aviation operations and regulatory compliance, training and digital learning, and seaplane and water aerodrome consultancy from AeroOps Solutions.",
  path: "/services/",
});

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services/" }]}
        title="Services"
        lede="Three consultancy divisions and a supporting stream of digital products."
      />
      <section className="section">
        <div className="container cards cards--2">
          {divisions.map((d) => (
            <article className="card card--link" key={d.slug}>
              <div className="card__top">
                <span className="card__code">{d.code} · DIVISION</span>
                <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h2 style={{ fontSize: "1.5rem", margin: 0 }}>
                <Link href={`/services/${d.slug}/`} className="stretched">
                  {d.name}
                </Link>
              </h2>
              <p>{d.summary}</p>
              <p className="mono">{d.services.map((s) => s.name).slice(0, 4).join(" · ")} …</p>
            </article>
          ))}
          <article className="card card--link">
            <div className="card__top">
              <span className="card__code">{digitalDivision.code} · CAPABILITY</span>
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h2 style={{ fontSize: "1.5rem", margin: 0 }}>
              <Link href="/digital-solutions/" className="stretched">
                {digitalDivision.name}
              </Link>
            </h2>
            <p>{digitalDivision.summary}</p>
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
