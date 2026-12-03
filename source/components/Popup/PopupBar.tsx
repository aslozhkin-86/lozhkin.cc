"use client";

import { useEffect, useState, type MouseEvent, type Ref } from "react";

import styles from "./PopupBar.module.css";

type PopupBarProps = {
  /** Shown on desktop only (Figma 6:83); the mobile bar (6:222) shows only Close. */
  title: string;
  /** Hide the title until the page has scrolled this far (px), then fade it in; it fades out again above. */
  titleAfterScroll?: number;
  className?: string;
} & (
  | { onClose: () => void; closeRef?: Ref<HTMLButtonElement>; href?: never }
  /** A page styled as a popup closes through a link; it goes back in history when it was opened from this site. */
  | { href: string; onClose?: never; closeRef?: never }
);

function CloseLabel() {
  return (
    <>
      Close
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20.4141 20.4141" fill="currentColor">
        <path d="M20.4141 1.41406L11.6211 10.207L20.4141 19L19 20.4141L10.207 11.6211L1.41406 20.4141L0 19L8.79297 10.207L0 1.41406L1.41406 0L10.207 8.79297L19 0L20.4141 1.41406Z" />
      </svg>
    </>
  );
}

function backToPrevious(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const previous = document.referrer ? new URL(document.referrer) : null;
  if (!previous || previous.origin !== window.location.origin || previous.href === window.location.href || window.history.length < 2) return;
  event.preventDefault();
  window.history.back();
}

/** Figma "Portfolio v4" popup bar (node 6:84): graphite, 56 px, the title on the left and Close on the right. */
export function PopupBar({ title, titleAfterScroll, className, href, onClose, closeRef }: PopupBarProps) {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    if (titleAfterScroll === undefined) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolledPast(window.scrollY >= titleAfterScroll);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [titleAfterScroll]);

  const titleHidden = titleAfterScroll !== undefined && !scrolledPast;
  return (
    <div className={[styles.bar, className].filter(Boolean).join(" ")}>
      <span className={styles.title} data-hidden={titleHidden ? "" : undefined} aria-hidden={titleHidden || undefined}>{title}</span>
      {href !== undefined ? (
        <a className={styles.close} href={href} onClick={backToPrevious}><CloseLabel /></a>
      ) : (
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose}><CloseLabel /></button>
      )}
    </div>
  );
}
