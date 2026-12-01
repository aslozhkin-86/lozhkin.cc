import homeStyles from "@/app/page.module.css";
import { PageCloseLink } from "@/components/PageCloseLink/PageCloseLink";
import { ProjectAction } from "@/components/ProjectAction/ProjectAction";
import footerStyles from "@/components/PortfolioFooter/PortfolioFooter.module.css";
import storyStyles from "@/components/ProjectStoryCard/ProjectStoryCard.module.css";
import styles from "./preview.module.css";

export function ElementSpecimens({ specimen }: { specimen: "actions" | "links" }) {
  if (specimen === "actions") {
    return <div className={`${homeStyles.home} ${styles.elementCanvas}`}>
      <header className={styles.elementIntro}><span>ELEMENTS / ACTIONS</span><h1>Small controls,<br />real states.</h1></header>
      <div className={styles.elementGrid}>
        <section className={styles.elementCard}><span className={styles.elementLabel}>HOMEPAGE / PROJECT ACTION</span><ProjectAction href="/projects/birmarket/breaking-the-inertia">Read the case</ProjectAction><code>ProjectAction / action</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>PROJECT / AVAILABLE</span><a className={storyStyles.readButton} href="/projects/birmarket/breaking-the-inertia">Read</a><code>ProjectStoryCard / readButton</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>PROJECT / UNAVAILABLE</span><span className={`${storyStyles.readButton} ${storyStyles.comingSoon}`} aria-disabled="true">soon</span><code>ProjectStoryCard / comingSoon</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>PAGE / CLOSE</span><PageCloseLink href="/playground/components" label="Return to component catalog" /><code>PageCloseLink</code></section>
      </div>
    </div>;
  }

  return <div className={`${homeStyles.home} ${styles.elementCanvas}`}>
      <header className={styles.elementIntro}><span>ELEMENTS / LINKS</span><h1>Ways through<br />the site.</h1></header>
      <div className={styles.elementGrid}>
        <section className={styles.elementCard}><span className={styles.elementLabel}>FOOTER / CONTACT</span><a className={footerStyles.link} href="mailto:a.s.lozhkin@gmail.com">Email</a><code>PortfolioFooter / link</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>CASE / TITLE</span><h2 className={storyStyles.title}><a href="/projects/birmarket/breaking-the-inertia">How design sped up company transformation</a></h2><code>ProjectStoryCard / title link</code></section>
      </div>
  </div>;
}
