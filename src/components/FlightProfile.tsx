"use client";

import { useEffect, useRef, useState } from "react";
import { ENGAGEMENT_STEPS } from "@/content/divisions";

/**
 * Engagement process as a flight profile: take-off (Enquiry), top of climb
 * (Scoping), cruise (Delivery), landing (Support). The profile line draws when
 * scrolled into view; static with reduced motion.
 */
const NODES = [
  { x: 70, y: 150 },
  { x: 330, y: 40 },
  { x: 650, y: 40 },
  { x: 930, y: 150 },
];

export default function FlightProfile({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const H = headingLevel === 2 ? "h2" : "h3";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="profile" ref={ref} data-inview={inView}>
      <svg className="profile__svg" viewBox="0 0 1000 180" aria-hidden="true" focusable="false">
        <line className="profile__ground" x1="0" y1="150" x2="1000" y2="150" />
        <line className="profile__tick" x1="330" y1="40" x2="330" y2="150" />
        <line className="profile__tick" x1="650" y1="40" x2="650" y2="150" />
        <path
          className="profile__line"
          d="M0 150 H70 C170 150 230 40 330 40 H650 C760 40 830 150 930 150 H1000"
        />
        {NODES.map((n, i) => (
          <g key={i}>
            <circle className="profile__node" cx={n.x} cy={n.y} r="7" />
            <text className="profile__alt" x={n.x} y={n.y - 16} textAnchor="middle">
              {["T/O", "TOC", "CRZ", "LDG"][i]}
            </text>
          </g>
        ))}
      </svg>
      <ol className="profile__steps">
        {ENGAGEMENT_STEPS.map((s, i) => (
          <li className="profile__step" key={s.key}>
            <span className="profile__step-no">0{i + 1}</span>
            <H>{s.title}</H>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
