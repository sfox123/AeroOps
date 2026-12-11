import { Fragment, type ReactNode } from "react";

const RE = /(\[[A-Z][^\]]*\])/g;

/** Renders text, marking any [PLACEHOLDER] so it is obvious before launch. */
export function Ph({ children }: { children: string }): ReactNode {
  const parts = children.split(RE);
  if (parts.length === 1) return children;
  return parts.map((part, i) =>
    RE.test(part) ? (
      <mark key={i} className="ph" title="Placeholder: replace before launch">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
