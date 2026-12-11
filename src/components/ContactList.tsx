import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, mailHref, telHref, whatsappHref } from "@/content/site";
import { Ph } from "./Ph";

/** Direct contact details. Links are only rendered once real values exist. */
export default function ContactList({ light = false, service }: { light?: boolean; service?: string }) {
  const mail = mailHref();
  const tel = telHref();
  const wa = whatsappHref(
    service ? `Hello AeroOps Solutions, I would like to discuss ${service}.` : undefined,
  );
  const { contact } = site;
  return (
    <ul className={`contact-list ${light ? "contact-list--light" : ""}`}>
      <li>
        <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="k">Email</span>
        {mail ? <a href={mail} data-track="email_click">{contact.email}</a> : <span><Ph>{contact.email}</Ph></span>}
      </li>
      <li>
        <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="k">Telephone</span>
        {tel ? <a href={tel} data-track="phone_click">{contact.telephone}</a> : <span><Ph>{contact.telephone}</Ph></span>}
      </li>
      <li>
        <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="k">WhatsApp</span>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">
            {contact.whatsapp}
          </a>
        ) : (
          <span><Ph>{contact.whatsapp}</Ph></span>
        )}
      </li>
      <li>
        <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="k">Location</span>
        <span>
          <Ph>{`${contact.city}, ${contact.country}`}</Ph>
        </span>
      </li>
    </ul>
  );
}
