"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { ContactLink, TrialButton } from "@/components/ui/ModalTriggers";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks } from "@/lib/content";
import { cn, replayLogoAnimation } from "@/lib/utils";

/** Scroll offset (px from viewport top) at which a section counts as "current" in the nav. */
const ACTIVE_OFFSET = 160;
/** Matches the CSS breakpoint where the nav collapses into the burger menu. */
const DESKTOP_MIN = 900;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current: string | null = null;
      for (const { id } of navLinks) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < ACTIVE_OFFSET) current = id;
      }
      setActive(current);
    };
    const onResize = () => {
      if (window.innerWidth > DESKTOP_MIN) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onDocClick = (e: globalThis.MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const replay = (e: MouseEvent<HTMLElement>) => replayLogoAnimation(e.currentTarget);

  return (
    <header id="hd" className={cn(scrolled && "s", menuOpen && "mo")}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="HRTray – Intelligent Hiring" onClick={replay}>
          <LogoMark />
        </Link>

        <nav id="nav" ref={navRef} className={cn(menuOpen && "open")}>
          {navLinks.map((link) =>
            link.opensContact ? (
              <ContactLink key={link.id} className={cn(active === link.id && "on")} onActivate={closeMenu}>
                {link.label}
              </ContactLink>
            ) : (
              <Link key={link.id} href={link.href} className={cn(active === link.id && "on")} onClick={closeMenu}>
                {link.label}
              </Link>
            ),
          )}
          <span className="nav-extra">
            {/* TODO(integration): "#login" has no target in the original site; point it at the HRTray app sign-in URL. */}
            <a className="nav-login" href="#login" onClick={closeMenu}>
              Login
            </a>
            <TrialButton className="btn cy nav-cta" onActivate={closeMenu}>
              Start Free Trial
            </TrialButton>
          </span>
        </nav>

        <div className="hr">
          <a className="bd" href="#login">
            Login
          </a>
          <TrialButton className="btn cy">Start Free Trial</TrialButton>
          <ThemeToggle />
          <button
            type="button"
            className="ic burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((o) => !o);
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
