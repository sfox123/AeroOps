import Link from "next/link";
import { ArrowRight, Cpu, Download, MessageSquare } from "lucide-react";
import PageHero from "@/components/PageHero";
import Kicker from "@/components/Kicker";
import Notice from "@/components/Notice";
import CtaBand from "@/components/CtaBand";
import { digitalDivision } from "@/content/divisions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aviation Digital Tools and Templates | AeroOps",
  description:
    "Document-control tools, training trackers, compliance templates and checklists for aviation organisations, in development at AeroOps Solutions.",
  path: "/digital-solutions/",
});

export default function DigitalSolutions() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Digital Solutions", href: "/digital-solutions/" }]}
        title={digitalDivision.name}
        lede={digitalDivision.summary}
        doc={[
          { label: "Capability", value: digitalDivision.code },
          { label: "Categories", value: "08" },
          { label: "Status", value: "IN DEVELOPMENT" },
        ]}
      />
      <section className="section" aria-labelledby="intro">
        <div className="container split">
          <div>
            <Kicker no="01">Introduction</Kicker>
            <h2 id="intro">Practical tools for day-to-day aviation administration</h2>
          </div>
          <div className="measure stack">
            <p className="lede" style={{ color: "var(--graphite)", marginBottom: 0 }}>
              {digitalDivision.intro}
            </p>
            <Notice title="Note">
              <p>{digitalDivision.note}</p>
            </Notice>
          </div>
        </div>
      </section>

      <section className="section section--cloud" aria-labelledby="categories">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Kicker no="02">Product categories</Kicker>
              <h2 id="categories">Status board</h2>
            </div>
            <p className="lede">Eight categories are in development. Register your interest and we will tell you when each is available.</p>
          </div>
          <ol className="status-board">
            {digitalDivision.categories.map(([title, text, fmt], i) => (
              <li className="status-row" key={title}>
                <span className="status-row__no">P-{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="status-row__fmt">{fmt}</span>
                <span className="badge status-chip">In development</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="supply">
        <div className="container">
          <div className="section-head">
            <Kicker no="03">Supply</Kicker>
            <h2 id="supply">How products will be supplied</h2>
          </div>
          <div className="cards cards--3">
            <article className="card">
              <Download size={26} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--navy)" }} />
              <h3>Editable formats</h3>
              <p>Products will be supplied as editable XLSX, DOCX and PPTX files, or as PDF where a fixed layout suits.</p>
            </article>
            <article className="card">
              <MessageSquare size={26} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--navy)" }} />
              <h3>Purchase or enquiry</h3>
              <p>At first, products will be available by enquiry with invoiced delivery. Online purchase will follow later.</p>
            </article>
            <article className="card">
              <Cpu size={26} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--navy)" }} />
              <h3>Technology solutions</h3>
              <p>
                We also support organisations that need custom tools or digital document control support for their own
                processes, offered by enquiry.
              </p>
            </article>
          </div>
          <div className="btn-row" style={{ marginTop: 40 }}>
            <Link href="/contact/?service=digital" className="btn">
              Register Your Interest <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Register Your Interest"
        text="Tell us which tools would help your organisation. We will let you know as each product becomes available."
        service="digital"
        serviceName="Digital Products"
      />
    </>
  );
}
