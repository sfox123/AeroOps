import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/content/site";
import ContactList from "./ContactList";
import Kicker from "./Kicker";
import { Ph } from "./Ph";

type Props = {
  heading?: string;
  text?: string;
  /** Pre-selects the enquiry form: division key or service slug */
  service?: string;
  serviceName?: string;
  showContacts?: boolean;
};

export default function CtaBand({
  heading = "Discuss Your Aviation Project",
  text = "Planning a new operation, a manual revision or a water aerodrome project? Let us discuss it in confidence.",
  service,
  serviceName,
  showContacts = true,
}: Props) {
  const href = service ? `/contact/?service=${encodeURIComponent(service)}` : "/contact/";
  const wa = whatsappHref(
    serviceName ? `Hello AeroOps Solutions, I would like to discuss ${serviceName}.` : undefined,
  );
  return (
    <section className="cta-band section" aria-labelledby="cta-heading">
      <div className="cta-band__grid-bg" aria-hidden="true" />
      <div className="container cta-band__grid">
        <div>
          <Kicker no="↗">Next step</Kicker>
          <h2 id="cta-heading">{heading}</h2>
          <p className="lede">
            <Ph>{text}</Ph>
          </p>
          <div className="btn-row">
            <Link href={href} className="btn btn--light">
              Make an Enquiry <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            {wa ? (
              <a href={wa} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">
                <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" /> WhatsApp Us
              </a>
            ) : (
              <Link href={href} className="btn btn--ghost-light">
                <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" /> WhatsApp Us
              </Link>
            )}
          </div>
        </div>
        {showContacts && <ContactList service={serviceName} />}
      </div>
    </section>
  );
}
