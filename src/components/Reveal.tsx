"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Subtle fade-in under 300 ms (brief 9.4). Content is visible without JS. */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: { as?: ElementType; className?: string; children: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) {
      setShown(true);
      return;
    }
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${shown === null ? "" : "reveal"} ${className}`} data-shown={shown ? "true" : "false"} {...rest}>
      {children}
    </Tag>
  );
}
