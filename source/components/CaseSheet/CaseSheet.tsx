import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { DotParallax } from "../../app/DotParallax";
import { CaseArticleReveal } from "../CaseStudyPage/CaseArticleReveal";
import { PageCopyright } from "../PageCopyright/PageCopyright";
import { PopupBar } from "../Popup";
import styles from "./CaseSheet.module.css";

export type CaseSheetProps = {
  /** Short project name in the bar (desktop only). */
  barTitle: string;
  title: string;
  /** Where Close leads when the page was not opened from this site; otherwise Close goes back. */
  closeHref: string;
  readingTime?: string;
  artwork: { src: string; alt: string; width: number; height: number };
  /** Case article blocks from `CaseArticleBlocks`, plus any custom `data-case-block` blocks. */
  children: ReactNode;
};

/**
 * Figma "Portfolio v4" case study page (node 6:6739): a separate route that looks and opens like the v4 Popup.
 * Arriving from another page of the site, the page rises from the bottom over the previous one
 * (a cross-document view transition, see globals.css), and its content fades in once it has arrived.
 */
export function CaseSheet({ barTitle, title, closeHref, readingTime, artwork, children }: CaseSheetProps) {
  return (
    <div className={styles.sheet} data-case-sheet="">
      <DotParallax />
      <PopupBar className={styles.bar} title={barTitle} href={closeHref} />
      <main className={styles.content}>
        <header className={styles.hero} style={{ "--artwork-ratio": artwork.height / artwork.width } as CSSProperties}>
          <Image className={styles.artwork} src={artwork.src} alt={artwork.alt} width={artwork.width} height={artwork.height} sizes="100vw" priority />
          <h1 className={styles.title}>{title}</h1>
          {readingTime ? (
            <p className={styles.meta}>
              <Image src="/projects/shared/reading-time-watch.svg" alt="" width={24} height={24} />
              {readingTime}
            </p>
          ) : null}
        </header>
        <CaseArticleReveal className={styles.article}>{children}</CaseArticleReveal>
        <PageCopyright className={styles.copyright} />
      </main>
    </div>
  );
}
