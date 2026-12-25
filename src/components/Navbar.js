"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BookCallButton from "./BookCallButton";
import VertexMark from "./VertexMark";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// On desktop, Contact is represented by the "Talk to us" pill on the right.
const DESKTOP_NAV = NAV.filter((link) => link.href !== "/contact");

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Close the mobile menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close the mobile menu on Escape or when the viewport grows past 720px.
  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 721px)");
    function onChange(event) {
      if (event.matches) setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  function handleBrandClick(event) {
    closeMenu();
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const contactActive = isActive("/contact");

  return (
    <header className="nav">
      <div className="nav__inner wrap">
        <div className="nav__left">
          <Link
            href="/"
            className="nav__brand"
            aria-label="Vertex, home"
            onClick={handleBrandClick}
          >
            <VertexMark className="nav__mark" size={34} />
            <span>Vertex</span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {DESKTOP_NAV.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="nav__actions">
          <Link
            href="/contact"
            className={`btn btn--ghost nav__talk${contactActive ? " is-active" : ""}`}
            aria-current={contactActive ? "page" : undefined}
            onClick={closeMenu}
          >
            Talk to us
          </Link>

          <BookCallButton className="btn btn--ink nav__cta" onClick={closeMenu}>
            <span className="nav__cta-full">Book a call</span>
            <span className="nav__cta-short">Book</span>
          </BookCallButton>

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="nav__panel" hidden={!menuOpen}>
        <nav className="nav__panel-links" aria-label="Mobile">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={isActive(link.href) ? "is-active" : undefined}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
