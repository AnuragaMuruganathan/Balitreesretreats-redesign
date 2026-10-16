"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const RETREAT_LINKS = [
  { href: "/retreats/", label: "Yoga Retreats", note: "Traditional Balinese Watukaru yoga retreat" },
  { href: "/teacher-training/", label: "Yoga Teacher Training", note: "6 nights, Balinese yoga style" },
  { href: "/taichi-qigong/", label: "Tai Chi & Yoga Retreat", note: "3 nights, starting on Sundays" },
];

// Pages with their own #enquiry form: Book Now stays on the page.
const HAS_ENQUIRY = new Set(["/retreats/", "/teacher-training/", "/taichi-qigong/"]);

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const ddBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const current = (href: string) => (pathname === href ? ({ "aria-current": "page" } as const) : {});
  const inRetreats = RETREAT_LINKS.some((l) => l.href === pathname);

  // Header shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating
  useEffect(() => {
    setNavOpen(false);
    setDdOpen(false);
  }, [pathname]);

  // Lock scroll and move focus when the mobile menu opens/closes
  useEffect(() => {
    if (navOpen === wasOpen.current) return;
    wasOpen.current = navOpen;
    document.body.style.overflow = navOpen ? "hidden" : "";
    // Only the open menu is reachable: the page behind it goes inert.
    document.querySelectorAll("main, .site-footer, .float-wa").forEach((el) => el.toggleAttribute("inert", navOpen));
    if (navOpen) closeRef.current?.focus();
    else if (window.innerWidth <= 960) toggleRef.current?.focus();
  }, [navOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const nav = document.getElementById("site-nav");
      if (e.key === "Tab" && nav?.classList.contains("is-open")) {
        const f = Array.from(nav.querySelectorAll<HTMLElement>("a[href], button")).filter((el) => el.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        return;
      }
      if (e.key !== "Escape") return;
      setNavOpen(false);
      setDdOpen((open) => {
        if (open) ddBtnRef.current?.focus();
        return false;
      });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container">
          <Link className="brand" href="/" aria-label="Balitrees Retreats — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/balitrees-logo-clear.webp" width={480} height={134} alt="Balitrees — self-healing with ancient yoga and meditation" />
          </Link>
          <button ref={toggleRef} className="nav-toggle" type="button" aria-controls="site-nav" aria-expanded={navOpen} aria-label="Open menu" onClick={() => setNavOpen(true)}>
            <svg aria-hidden="true"><use href="#i-menu" /></svg>
          </button>
          <div className={`nav-scrim${navOpen ? " is-open" : ""}`} aria-hidden="true" onClick={() => setNavOpen(false)} />

          <nav
            className={`nav${navOpen ? " is-open" : ""}`}
            id="site-nav"
            aria-label="Main"
            {...(navOpen ? { role: "dialog", "aria-modal": true } : {})}
          >
            <button ref={closeRef} className="nav-toggle nav-close" type="button" aria-label="Close menu" onClick={() => setNavOpen(false)}>
              <svg aria-hidden="true"><use href="#i-close" /></svg>
            </button>
            <ul className="nav__list">
              <li className="nav__item"><Link className="nav__link" href="/about/" {...current("/about/")}>About Us</Link></li>
              <li className="nav__item"><Link className="nav__link" href="/rooms/" {...current("/rooms/")}>Our Rooms</Link></li>
              <li
                className={`nav__item${inRetreats ? " is-current" : ""}${ddOpen ? " is-open" : ""}`}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node) && window.innerWidth > 960) setDdOpen(false);
                }}
              >
                <button ref={ddBtnRef} className="nav__link" type="button" aria-expanded={ddOpen} aria-controls="dd-retreats" onClick={() => setDdOpen((o) => !o)}>
                  Yoga Retreats <svg aria-hidden="true"><use href="#i-chevron" /></svg>
                </button>
                <ul className="dropdown" id="dd-retreats">
                  {RETREAT_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} {...current(l.href)}>{l.label}<small>{l.note}</small></Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav__item"><Link className="nav__link" href="/yoga-watukaru/" {...current("/yoga-watukaru/")}>Yoga Watukaru</Link></li>
              <li className="nav__item"><Link className="nav__link" href="/gallery/" {...current("/gallery/")}>Gallery</Link></li>
              <li className="nav__item"><Link className="nav__link" href="/contact/" {...current("/contact/")}>Contact Us</Link></li>
            </ul>
            <Link className="btn" href={HAS_ENQUIRY.has(pathname) ? "#enquiry" : "/retreats/#enquiry"}>Book Now</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
