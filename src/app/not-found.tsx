import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { divisions } from "@/content/divisions";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "70vh" }}>
      <div className="container page-hero__inner">
        <p className="kicker">
          <span className="kicker__no">ERR</span>
          <span className="kicker__rule" aria-hidden="true" />
          <span>Off the chart</span>
        </p>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1 style={{ marginTop: 0 }}>This page could not be found</h1>
        <p className="lede">The page may have moved. These routes will get you back on track.</p>
        <ul style={{ listStyle: "none", display: "grid", gap: 4, margin: "24px 0 32px" }}>
          {divisions.map((d) => (
            <li key={d.slug}>
              <Link href={`/services/${d.slug}/`} className="link-arrow" style={{ color: "var(--signal)" }}>
                {d.code} · {d.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="btn-row">
          <Link href="/" className="btn btn--light">
            Return home
          </Link>
          <Link href="/contact/" className="btn btn--ghost-light">
            Make an Enquiry <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
