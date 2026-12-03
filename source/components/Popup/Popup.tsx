"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import styles from "./Popup.module.css";

/*
 * Opening: the bar appears at the bottom of the screen and rises fast, braking hard near the top and
 * settling softly into place (an expo-style ease-out), pulling an empty black page behind it.
 * The content fades in only once the page has fully arrived. Closing runs the other way, quicker.
 */
const OPEN = { duration: 760, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };
const CLOSE = { duration: 420, easing: "cubic-bezier(0.5, 0, 0.75, 0)" };
const BELOW = "translate3d(0, 100%, 0)";
const IN_PLACE = "translate3d(0, 0, 0)";

export type PopupProps = {
  id: string;
  /** Shown in the bar on desktop (Figma 6:83); the mobile bar (6:222) shows only Close. */
  title: string;
  /** Accessible name of the dialog. */
  label: string;
  open: boolean;
  /** Called when the visitor asks to close (Close, Escape). Set `open` to false to run the closing motion. */
  onClose: () => void;
  children: ReactNode;
};

/** Figma "Portfolio v4" full-screen popup (node 6:359): a graphite bar with the title and Close over a black page. */
export function Popup({ id, title, label, open, onClose, children }: PopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const motion = useRef<Animation | null>(null);
  const previousOverflow = useRef<{ html: string; body: string } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !sheet) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Start from wherever a running animation has the page, so a quick reversal does not jump.
    const current = getComputedStyle(sheet).transform;
    const from = current && current !== "none" ? current : null;
    motion.current?.cancel();

    if (open && !dialog.open) {
      previousOverflow.current = { html: document.documentElement.style.overflow, body: document.body.style.overflow };
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      closeRef.current?.focus({ preventScroll: true });
      setRevealed(false);
      const animation = sheet.animate([{ transform: BELOW }, { transform: IN_PLACE }], { ...OPEN, duration: reduced ? 0 : OPEN.duration });
      motion.current = animation;
      animation.finished.then(() => setRevealed(true), () => {});
    } else if (open && dialog.open) {
      // Reopened while closing: rise again from the current position.
      setRevealed(false);
      const animation = sheet.animate([{ transform: from ?? BELOW }, { transform: IN_PLACE }], { ...OPEN, duration: reduced ? 0 : OPEN.duration });
      motion.current = animation;
      animation.finished.then(() => setRevealed(true), () => {});
    } else if (!open && dialog.open) {
      setRevealed(false);
      const animation = sheet.animate([{ transform: from ?? IN_PLACE }, { transform: BELOW }], { ...CLOSE, duration: reduced ? 0 : CLOSE.duration, fill: "forwards" });
      motion.current = animation;
      animation.finished.then(() => {
        dialog.close();
        animation.cancel();
      }, () => {});
    }
  }, [open]);

  useEffect(() => () => {
    motion.current?.cancel();
    if (previousOverflow.current) {
      document.documentElement.style.overflow = previousOverflow.current.html;
      document.body.style.overflow = previousOverflow.current.body;
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className={styles.dialog}
      aria-label={label}
      onKeyDown={(event) => {
        // Escape: close with the motion. Handling the key itself keeps Chrome from closing the dialog at once.
        if (event.key !== "Escape") return;
        event.preventDefault();
        onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose(); // the browser closed it directly: keep the parent in sync
        if (!previousOverflow.current) return;
        document.documentElement.style.overflow = previousOverflow.current.html;
        document.body.style.overflow = previousOverflow.current.body;
        previousOverflow.current = null;
      }}
    >
      <div ref={sheetRef} className={styles.sheet} data-revealed={revealed ? "" : undefined}>
        <div className={styles.bar}>
          <span className={styles.title}>{title}</span>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose}>
            Close
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20.4141 20.4141" fill="currentColor">
              <path d="M20.4141 1.41406L11.6211 10.207L20.4141 19L19 20.4141L10.207 11.6211L1.41406 20.4141L0 19L8.79297 10.207L0 1.41406L1.41406 0L10.207 8.79297L19 0L20.4141 1.41406Z" />
            </svg>
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  );
}
