/**
 * Decorative approach path drawn across the hero, chart-style. Waypoints are
 * the four engagement steps; the touchdown sits on the water.
 */
const WPS = [
  { x: 120, y: 120, label: "ENQUIRY", sym: "tri" },
  { x: 380, y: 300, label: "SCOPING", sym: "star" },
  { x: 620, y: 470, label: "DELIVERY", sym: "tri" },
  { x: 820, y: 628, label: "SUPPORT", sym: "td" },
] as const;

function Sym({ type }: { type: string }) {
  if (type === "tri") return <path className="approach__sym" d="M0 -9 L8 6 L-8 6 Z" />;
  if (type === "star")
    return <path className="approach__sym" d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" />;
  return (
    <g>
      <circle className="approach__sym" r="9" />
      <circle r="3" fill="#fff" />
    </g>
  );
}

export default function HeroApproach() {
  const d = "M40 40 C 180 150, 300 250, 380 300 S 560 430, 620 470 S 760 600, 820 628 L 980 712";
  return (
    <div className="approach" aria-hidden="true">
      <svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
        <path className="approach__path" d="M0 160 C 240 260, 420 420, 640 520 S 900 680, 1000 720" />
        <path className="approach__track" d={d} />
        {/* glide slope ticks */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={i}
            x1={860 + i * 14}
            y1={708}
            x2={860 + i * 14}
            y2={720}
            stroke="rgba(156,195,230,.55)"
            strokeWidth="1"
          />
        ))}
        {WPS.map((w, i) => (
          <g
            key={w.label}
            className="approach__wp"
            transform={`translate(${w.x} ${w.y})`}
            style={{ animationDelay: `${0.6 + i * 0.45}s` }}
          >
            <Sym type={w.sym} />
            <text className="approach__label approach__label--strong" x={i === 3 ? -18 : 18} y="-6" textAnchor={i === 3 ? "end" : "start"}>
              {w.label}
            </text>
            <text className="approach__label" x={i === 3 ? -18 : 18} y="12" textAnchor={i === 3 ? "end" : "start"}>
              {`WP0${i + 1} · STEP ${i + 1}/4`}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
