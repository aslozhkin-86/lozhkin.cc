import type { ReactNode } from "react";

import { DotParallax } from "../../app/DotParallax";
import { PopupBar } from "../Popup";
import styles from "./PageSheet.module.css";

export type PageSheetProps = {
  /** Shown in the bar on desktop only. */
  barTitle: string;
  /** Show the bar title only after this much scrolling (px). */
  barTitleAfterScroll?: number;
  /** Where Close leads when the page was not opened from this site; otherwise Close goes back. */
  closeHref: string;
  /** The homepage's v4 dot layer with its scroll parallax. */
  dots?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * A separate route that looks and opens like the v4 Popup (Figma 6:359): the popup bar over a black page.
 * Arriving from another page of the site, the page rises from the bottom over the previous one
 * (a cross-document view transition, see app/pageTransition.ts), and its content fades in once it has arrived.
 */
export function PageSheet({ barTitle, barTitleAfterScroll, closeHref, dots = false, className, children }: PageSheetProps) {
  return (
    <div className={[styles.sheet, className].filter(Boolean).join(" ")} data-page-sheet="">
      {dots ? <DotParallax /> : null}
      <PopupBar className={styles.bar} title={barTitle} titleAfterScroll={barTitleAfterScroll} href={closeHref} />
      <main className={styles.content}>{children}</main>
    </div>
  );
}
