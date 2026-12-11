import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Wordmark from "./Wordmark";
import { Ph } from "./Ph";
import { site, legalLinks, isSet, mailHref, telHref, whatsappHref } from "@/content/site";
import { divisions } from "@/content/divisions";
import CookieSettingsButton from "./CookieSettingsButton";
import { cacheLife } from "next/cache";

/** Copyright year, generated automatically (brief 8.10); cached and refreshed daily. */
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  const mail = mailHref();
  const tel = telHref();
  const wa = whatsappHref();
  const { contact } = site;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p style={{ marginTop: 20, maxWidth: "34ch" }}>
              Specialist aviation consultancy for operations, regulatory compliance, training and seaplane and water
              aerodrome projects. Based in Sri Lanka, working internationally.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link href={`/services/${d.slug}/`}>{d.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/digital-solutions/">Digital Solutions</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/about/">About Us</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>{mail ? <a href={mail} data-track="email_click">{contact.email}</a> : <span><Ph>{contact.email}</Ph></span>}</li>
              <li>{tel ? <a href={tel} data-track="phone_click">{contact.telephone}</a> : <span><Ph>{contact.telephone}</Ph></span>}</li>
              <li>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">WhatsApp {contact.whatsapp}</a>
                ) : (
                  <span>WhatsApp <Ph>{contact.whatsapp}</Ph></span>
                )}
              </li>
              <li>
                <span><Ph>{`${contact.city}, ${contact.country}`}</Ph></span>
              </li>
              <li>
                {isSet(site.social.linkedin) ? (
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <span>LinkedIn <Ph>{site.social.linkedin}</Ph></span>
                )}
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-giant" aria-hidden="true">
          AeroOps
        </p>
      </div>
      <div className="footer-bottom container">
        <p>
          © <Year /> AeroOps Solutions. <Ph>{site.legal.registered}</Ph>.
        </p>
        <p>
          AeroOps Solutions is an independent consultancy. Regulatory approval decisions rest with the relevant civil
          aviation authority.
        </p>
      </div>
    </footer>
  );
}
