import { Clock, Timer } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import ContactList from "@/components/ContactList";
import LiveClock from "@/components/LiveClock";
import { Ph } from "@/components/Ph";
import { getCountries } from "@/content/countries";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact AeroOps Solutions | Aviation Consultancy Enquiries",
  description:
    "Discuss your aviation operations, compliance, training or seaplane project in confidence. Enquiries are answered by email, telephone or WhatsApp.",
  path: "/contact/",
});

export default function Contact() {
  const countries = getCountries();
  return (
    <>
      <PageHero crumbs={[{ label: "Contact", href: "/contact/" }]} title="Contact AeroOps Solutions">
        <p className="lede">
          <Ph>{`Thank you for your interest in AeroOps Solutions. Please share a few details about your organisation and requirements, and we will respond within ${site.contact.responseTime}.`}</Ph>
        </p>
      </PageHero>
      <section className="section">
        <div className="container contact-layout">
          <div>
            <p style={{ marginBottom: 32 }}>
              All enquiries are treated in confidence. If you would prefer to discuss your project directly, you can
              reach us by email, telephone or WhatsApp.
            </p>
            <EnquiryForm countries={countries} />
          </div>
          <aside className="contact-panel" aria-labelledby="direct-contact">
            <h2 id="direct-contact">Direct contact</h2>
            <ContactList light />
            <div>
              <p className="kicker" style={{ marginBottom: 10 }}>
                <Clock size={16} strokeWidth={1.5} aria-hidden="true" /> Sri Lanka time · UTC+05:30
              </p>
              <LiveClock className="clock" />
              <p style={{ marginTop: 12, fontSize: "1rem" }}>
                Hours: <Ph>{site.contact.hours}</Ph>, Sri Lanka time (UTC+5:30)
              </p>
            </div>
            <p style={{ display: "flex", gap: 10, fontSize: "1rem", margin: 0 }}>
              <Timer size={20} strokeWidth={1.5} aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 3, color: "var(--navy)" }} />
              <span>
                <Ph>{`We aim to respond to every enquiry within ${site.contact.responseTime}.`}</Ph>
              </span>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
