/* eslint-disable @next/next/no-html-link-for-pages -- The static portfolio uses native anchors for route navigation. */

import { DotParallax } from "../DotParallax";
import homeStyles from "../page.module.css";
import { Components } from "./Components";
import { Foundations } from "./Foundations";
import styles from "./playground.module.css";

type PlaygroundPage = "foundations" | "components";

export function Playground({ page }: { page: PlaygroundPage }) {
  return (
    <div className={`${homeStyles.home} ${styles.playground}`} data-portfolio-home>
      <DotParallax />
      <main className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Playground pages">
          <a className={styles.brand} href="/" aria-label="Back to portfolio">AL<span>↗</span></a>
          <div className={styles.sidebarMiddle}>
            <span className={styles.eyebrow}>SITE / PLAYGROUND</span>
            <nav className={styles.sectionNav} aria-label="Playground pages">
              <a href="/playground" aria-current={page === "foundations" ? "page" : undefined}>01 / Foundations</a>
              <a href="/playground/components" aria-current={page === "components" ? "page" : undefined}>02 / Components</a>
            </nav>
          </div>
          <p className={styles.sidebarNote}>A local space to inspect the pieces used across the portfolio.</p>
        </aside>

        <div className={styles.content}>
          {page === "foundations" ? <Foundations /> : <Components />}
          <footer className={styles.endnote}><span>Built from the portfolio itself.</span><a href="/">Back to site ↗</a></footer>
        </div>
      </main>
    </div>
  );
}
