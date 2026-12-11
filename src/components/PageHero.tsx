import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import ChartField from "./ChartField";

type Props = {
  crumbs: Crumb[];
  title: string;
  lede?: string;
  doc?: { label: string; value: string }[];
  mode?: "chart" | "water";
  animate?: boolean;
  children?: React.ReactNode;
};

export default function PageHero({ crumbs, title, lede, doc, mode = "chart", animate = false, children }: Props) {
  return (
    <section className="page-hero">
      <ChartField mode={mode} animate={animate} origin={[0.85, 0.15]} />
      <div className="container page-hero__inner">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
        {doc && (
          <div className="doc-strip" aria-label="Document control">
            {doc.map((d) => (
              <span key={d.label}>
                {d.label} <b>{d.value}</b>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
