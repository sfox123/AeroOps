import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Ph } from "@/components/Ph";
import { divisions } from "@/content/divisions";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Thank You | AeroOps Solutions",
  description: "Your enquiry has been received by AeroOps Solutions.",
  path: "/contact/thank-you/",
  noindex: true,
});

export default function ThankYou() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Contact", href: "/contact/" },
          { label: "Thank you", href: "/contact/thank-you/" },
        ]}
        title="Thank you."
        doc={[{ label: "Status", value: "ENQUIRY RECEIVED" }]}
      >
        <p className="lede">
          <Ph>{`Your enquiry has been received and a confirmation has been sent to your email address. We will be in touch within ${site.contact.responseTime}.`}</Ph>
        </p>
      </PageHero>
      <section className="section">
        <div className="container">
          <h2>While you wait</h2>
          <div className="cards cards--3">
            {divisions.map((d) => (
              <article className="card card--link" key={d.slug}>
                <span className="card__code">{d.code}</span>
                <h3>
                  <Link href={`/services/${d.slug}/`} className="stretched">
                    {d.name}
                  </Link>
                </h3>
                <span className="link-arrow" aria-hidden="true">
                  Explore <ArrowUpRight size={18} strokeWidth={1.5} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
