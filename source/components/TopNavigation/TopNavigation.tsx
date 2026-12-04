"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./TopNavigation.module.css";

const links = [
  { label: "Contact", href: "/contact" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alexanderlozhkin/", external: true },
  { label: "For agents", href: "/work", secondary: true },
] as const;

/**
 * Figma "Portfolio v4" top navigation (nodes 1:398 desktop, 4:1301 mobile).
 * Desktop shows the links inline; below 1080 px a two-line button opens them in a panel under the bar.
 */
export function TopNavigation() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1080px)");
    const onBreakpoint = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <div ref={barRef} className={styles.bar}>
      <nav className={styles.navigation} aria-label="Main navigation">
        <button
          ref={buttonRef}
          className={styles.menuButton}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation-links"
          onClick={() => setOpen((current) => !current)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <ul className={styles.links} id="main-navigation-links" data-open={open ? "" : undefined}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...("external" in link ? { target: "_blank", rel: "noreferrer" } : {})}
                data-secondary={"secondary" in link ? "" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className={styles.location}>
        <span className={styles.place}>Georgia</span> <span className={styles.timezone}>GMT +4</span>
      </p>
    </div>
  );
}
