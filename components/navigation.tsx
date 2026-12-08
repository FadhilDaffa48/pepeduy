"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { Brand } from "@/components/brand";
import { downloadHref, navigation } from "@/lib/site";

const compactQuery = "(max-width: 700px)";

function subscribeToCompactLayout(callback: () => void) {
  const media = window.matchMedia(compactQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function isCompactLayout() {
  return window.matchMedia(compactQuery).matches;
}

function desktopSnapshot() {
  return false;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const compact = useSyncExternalStore(subscribeToCompactLayout, isCompactLayout, desktopSnapshot);
  const menuOpen = compact && open;
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sections = [...navigation.map(({ href }) => href), downloadHref].flatMap((href) => {
      const section = document.getElementById(href.slice(1));
      return section ? [{ href, section }] : [];
    });
    let frame = 0;

    function update() {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const readingLine = (header.current?.offsetHeight ?? 0) + 48;
      const current = sections.findLast(({ section }) => section.getBoundingClientRect().top <= readingLine);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? downloadHref : current?.href ?? "");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => subscribeToCompactLayout(() => {
    if (!isCompactLayout()) setOpen(false);
  }), []);

  useEffect(() => {
    if (!menuOpen) return;
    firstLink.current?.focus({ preventScroll: true });

    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        if (header.current?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [menuOpen]);

  function handleAnchor(event: MouseEvent<HTMLAnchorElement>) {
    if (!menuOpen || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    section?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header
      ref={header}
      className="site-header"
      data-scrolled={scrolled}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div className="shell nav-inner">
        <Brand onClick={handleAnchor} />
        <nav
          id="main-navigation"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main"
          inert={compact && !menuOpen}
        >
          <ul className="nav-links">
            {navigation.map(({ label, href }, index) => (
              <li key={href}>
                <a
                  ref={index === 0 ? firstLink : undefined}
                  href={href}
                  aria-current={active === href ? "location" : undefined}
                  onClick={handleAnchor}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="button button-primary button-download nav-cta"
          href={downloadHref}
          aria-label="Download ExamMate"
          onClick={handleAnchor}
        >
          <Download size={17} aria-hidden />
          <span>Download<span className="nav-cta-app"> app</span></span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          ref={toggle}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!menuOpen)}
        >
          <Menu className="nav-menu-icon" size={21} aria-hidden />
          <X className="nav-close-icon" size={21} aria-hidden />
        </button>
      </div>
    </header>
  );
}
