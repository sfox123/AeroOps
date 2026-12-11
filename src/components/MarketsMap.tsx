"use client";

import { useState } from "react";
import { MAP } from "@/content/map";

/**
 * "Where we focus": dot-matrix land (Natural Earth via world-atlas, generated
 * by scripts/build-map.mjs) with routes from the Sri Lanka base to the market
 * sequence in the business plan. Wording is deliberately about focus, not
 * existing clients (brief 2.4 / 14.3).
 */
const { W, H } = MAP;
const px = MAP.px;
const py = MAP.py;

const BASE = { lat: 6.93, lon: 79.86 };

const MARKETS = [
  {
    id: "lk",
    name: "Sri Lanka",
    tag: "Base",
    lat: 6.93,
    lon: 79.86,
    text: "Our base. Operations, compliance and training work for Sri Lankan operators, with international clients from the outset.",
    dx: 14,
    dy: 26,
  },
  {
    id: "mv",
    name: "Maldives",
    tag: "Seaplane priority",
    lat: 4.18,
    lon: 73.51,
    text: "Seaplane and water aerodrome work prepared within the Maldives Civil Aviation Regulations for water aerodromes and seaplane platforms.",
    dx: -14,
    dy: 26,
  },
  {
    id: "in",
    name: "India",
    tag: "Seaplane priority",
    lat: 21.5,
    lon: 78.5,
    text: "Seaplane and water aerodrome work prepared within India's Civil Aviation Requirements and seaplane guidelines.",
    dx: 14,
    dy: 5,
  },
  { id: "bd", name: "Bangladesh", tag: "Target region", lat: 23.8, lon: 90.4, text: "A target region for operations, compliance and training support as the business grows.", dx: 14, dy: 5 },
  { id: "np", name: "Nepal", tag: "Target region", lat: 27.7, lon: 85.3, text: "A target region for operations, compliance and training support as the business grows.", dx: 14, dy: -10 },
  { id: "sea", name: "Southeast Asia", tag: "Target region", lat: 1.35, lon: 103.8, text: "A target region for wider expansion across operations, training and seaplane work.", dx: -14, dy: -16 },
  { id: "me", name: "Middle East", tag: "Target region", lat: 25.2, lon: 55.3, text: "A target region for wider expansion across operations, training and seaplane work.", dx: 14, dy: 5 },
] as const;

function arc(lat: number, lon: number) {
  const x1 = px(BASE.lon), y1 = py(BASE.lat), x2 = px(lon), y2 = py(lat);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const k = Math.min(110, len * 0.32);
  let nx = -dy / len, ny = dx / len;
  if (ny > 0) { nx = -nx; ny = -ny; } // always bow upwards
  const cx = mx + nx * k, cy = my + ny * k;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/** landPath is built on the server (see MarketsSection) so the 1,900-point dataset never ships as JS. */
export default function MarketsMap({ landPath }: { landPath: string }) {
  const [active, setActive] = useState<string>("mv");
  const current = MARKETS.find((m) => m.id === active)!;

  return (
    <div className="markets">
      <div>
        <ul className="markets__list" aria-label="Markets">
          {MARKETS.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                className="markets__btn"
                aria-pressed={active === m.id}
                onClick={() => setActive(m.id)}
                onMouseEnter={() => setActive(m.id)}
                onFocus={() => setActive(m.id)}
              >
                <b>{m.name}</b>
                <span className="markets__tag">{m.tag}</span>
                {active === m.id && <small>{m.text}</small>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="markets__map">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} className="markets__grat" x1={px(40 + i * 10)} y1={0} x2={px(40 + i * 10)} y2={H} />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} className="markets__grat" x1={0} y1={py(-5 + i * 10)} x2={W} y2={py(-5 + i * 10)} />
          ))}
          <path className="markets__land" d={landPath} strokeWidth={5.2} />
          {MARKETS.filter((m) => m.id !== "lk").map((m) => (
            <path key={m.id} className="markets__arc" d={arc(m.lat, m.lon)} data-active={active === m.id} />
          ))}
          {MARKETS.map((m) => {
            const x = px(m.lon), y = py(m.lat);
            const isBase = m.id === "lk";
            return (
              <g key={m.id}>
                {(isBase || active === m.id) && <circle className="markets__pulse" cx={x} cy={y} r={10} />}
                <circle className={isBase ? "markets__pt markets__base" : "markets__pt"} cx={x} cy={y} r={isBase ? 7 : 6} data-active={active === m.id} />
                <text
                  className="markets__label"
                  x={x + m.dx}
                  y={y + m.dy}
                  textAnchor={m.dx < 0 ? "end" : "start"}
                  data-active={active === m.id}
                >
                  {m.name}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="markets__coords" aria-live="polite">
          {current.lat.toFixed(2)}°{current.lat >= 0 ? "N" : "S"} {current.lon.toFixed(2)}°E · {current.tag}
        </p>
      </div>
    </div>
  );
}
