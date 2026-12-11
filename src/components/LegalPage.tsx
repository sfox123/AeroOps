import PageHero from "./PageHero";
import { Ph } from "./Ph";
import { legalPages } from "@/content/legal";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function legalMetadata(slug: string) {
  const p = legalPages[slug];
  return pageMetadata({ title: p.seoTitle, description: p.description, path: `/${slug}/` });
}

export default function LegalPage({ slug }: { slug: string }) {
  const p = legalPages[slug];
  return (
    <>
      <PageHero
        crumbs={[{ label: p.title, href: `/${slug}/` }]}
        title={p.title}
        doc={[
          { label: "Last updated", value: site.legal.lastUpdated.toUpperCase() },
          { label: "Sections", value: String(p.sections.length).padStart(2, "0") },
        ]}
      >
        <p className="lede">
          <Ph>{p.intro}</Ph>
        </p>
      </PageHero>
      <section className="section">
        <div className="container legal">
          <nav className="legal-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {p.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal-body">
            {p.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i}>
                      {b.map((li) => (
                        <li key={li}>
                          <Ph>{li}</Ph>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>
                      <Ph>{b}</Ph>
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
