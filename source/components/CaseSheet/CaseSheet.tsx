import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { CaseArticleReveal } from "../CaseStudyPage/CaseArticleReveal";
import { PageCopyright } from "../PageCopyright/PageCopyright";
import { PageSheet } from "../PageSheet/PageSheet";
import styles from "./CaseSheet.module.css";

export type CaseSheetProps = {
  title: string;
  /** Where Close leads when the page was not opened from this site; otherwise Close goes back. */
  closeHref: string;
  readingTime?: string;
  artwork: { src: string; alt: string; width: number; height: number };
  /** Case article blocks from `CaseArticleBlocks`, plus any custom `data-case-block` blocks. */
  children: ReactNode;
};

/**
 * Figma "Portfolio v4" case study page (node 6:6739), on a PageSheet: a separate route that looks and opens like the v4 Popup.
 * The bar starts empty; the page title fades into it once the visitor has scrolled 200 px (desktop: the mobile bar has no title).
 */
export function CaseSheet({ title, closeHref, readingTime, artwork, children }: CaseSheetProps) {
  return (
    <PageSheet barTitle={title} barTitleAfterScroll={200} closeHref={closeHref} dots className={styles.sheet}>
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
    </PageSheet>
  );
}
