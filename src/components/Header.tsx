"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";
import { nav } from "@/content/site";
import { divisions } from "@/content/divisions";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDdOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!ddOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDdOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDdOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [ddOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const h = headerRef.current?.getBoundingClientRect().bottom ?? 76;
    document.documentElement.style.setProperty("--mm-top", `${h}px`);
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <header ref={headerRef} className="site-header" data-scrolled={scrolled}>
        <div className="container site-header__inner">
          <Wordmark />
          <nav className="site-header__nav" aria-label="Primary">
            <Link href="/" className="nav-link" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            {nav.map((item) =>
              "hasDivisions" in item ? (
                <div className="nav-dd" ref={ddRef} key={item.href}>
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={ddOpen}
                    aria-controls="services-menu"
                    onClick={() => setDdOpen((v) => !v)}
                  >
                    Services <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  {ddOpen && (
                    <div className="nav-dd__panel" id="services-menu">
                      {divisions.map((d) => (
                        <Link key={d.slug} href={`/services/${d.slug}/`} className="nav-dd__item">
                          <span className="nav-dd__code">{d.code} ·· DIVISION</span>
                          <span className="nav-dd__name">{d.name}</span>
                          <span className="nav-dd__sum">{d.summary}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="header-actions">
            <Link href="/contact/" className="btn btn--light btn--sm header-cta">
              Make an Enquiry
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about/">About</Link>
            </li>
            <li>
              <Link href="/services/">Services</Link>
              <ul className="sub">
                {divisions.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/services/${d.slug}/`}>{d.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href="/digital-solutions/">Digital Solutions</Link>
            </li>
            <li>
              <Link href="/contact/">Contact</Link>
            </li>
          </ul>
          <Link href="/contact/" className="btn btn--light">
            Make an Enquiry <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </>
  );
}
