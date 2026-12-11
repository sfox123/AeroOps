import { ShieldCheck } from "lucide-react";

export default function Notice({ title = "Important notice", children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="notice" aria-label={title}>
      <ShieldCheck className="notice__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </aside>
  );
}
