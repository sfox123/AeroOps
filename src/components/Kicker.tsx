export default function Kicker({ no, children }: { no?: string; children: React.ReactNode }) {
  return (
    <p className="kicker">
      {no && <span className="kicker__no">{no}</span>}
      <span className="kicker__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
