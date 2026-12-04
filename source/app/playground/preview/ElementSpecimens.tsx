import homeStyles from "@/app/page.module.css";
import { PageCloseLink } from "@/components/PageCloseLink/PageCloseLink";
import { CaseHeader } from "@/components/CaseHeader";
import { ProjectAction } from "@/components/ProjectAction/ProjectAction";
import { ProjectPreviewCard } from "@/components/ProjectPreviewCard";
import { Tag } from "@/components/Tag";
import { PopupSpecimen } from "./PopupSpecimen";
import { PopupBar } from "@/components/Popup";
import contactStyles from "@/components/ContactLines/ContactLines.module.css";
import storyStyles from "@/components/ProjectStoryCard/ProjectStoryCard.module.css";
import styles from "./preview.module.css";

export function ElementSpecimens({ specimen }: { specimen: "actions" | "links" | "v4-elements" }) {
  if (specimen === "v4-elements") {
    return <div className={`${homeStyles.home} ${styles.elementCanvas}`}>
      <header className={styles.elementIntro}><span>ELEMENTS / PORTFOLIO V4</span><h1>New blocks,<br />new styles.</h1></header>
      <div className={styles.elementGrid}>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / TAG</span><span className={styles.tagRow}><Tag>Marketplace</Tag><Tag>B2C</Tag></span><code>Tag</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / BUTTON</span><ProjectAction href="/projects/birmarket/breaking-the-inertia">Read the case</ProjectAction><code>ProjectAction / action</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / CARD PREVIEW · EMPTY</span><ProjectPreviewCard /><code>ProjectPreviewCard (no props)</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / CARD PREVIEW · FIRST TAG ROW, REST ON HOVER</span><ProjectPreviewCard href="/#birmarket-2027" title="Rethinking Birmarket for 2027" tags={["Marketplace", "B2C", "B2B", "Logistic"]}
          image={{ src: "/homepage/birmarket/vision-2027/hero-poster.jpg", alt: "Birmarket 2027 mobile concept", width: 1280, height: 720 }} /><code>ProjectPreviewCard image · title · tags · href</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / CARD PREVIEW · EVENT, LINK LABEL ON HOVER</span><ProjectPreviewCard href="https://www.youtube.com/live/O_4V_bdwSB8?si=ZYEeleple7Oya2kz&t=3285" linkLabel="Watch"
          title={<>DigitalHeights IT conference. Spoke about rebranding a digital wallet in “Branding for Dummies”<br />Baku, 2023</>}
          image={{ src: "/homepage/speaking/digitalheights.jpg", alt: "Alexander on stage at DigitalHeights", width: 600, height: 800 }} /><code>ProjectPreviewCard image · title · external href · linkLabel</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / CARD PREVIEW · EVENT WITHOUT LINK (FOCUS OR TAP)</span><ProjectPreviewCard
          title={<>GeekBrains. Taught an open class for a cohort of design students<br />Moscow, 2022</>}
          image={{ src: "/homepage/speaking/geekbrains.jpg", alt: "Alexander teaching an open class for GeekBrains", width: 600, height: 800 }} /><code>ProjectPreviewCard image · title (no href)</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / POPUP</span><PopupSpecimen /><code>Popup (open · onClose · title)</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>V4 / POPUP BAR · CASE PAGE</span><PopupBar title="Birmarket" onClose={() => {}} /><code>PopupBar (title · onClose | href); PageSheet (case page, Contact) uses the href form</code></section>
      </div>
      <CaseHeader title="Birmarket design audit" titleId="playground-case-header"
        columns={["We audited the main shopping journeys to see where people got stuck.", "A second column appears when a project has two paragraphs."]}
        link={{ href: "/projects/birmarket/breaking-the-inertia", label: "Read the case" }} />
    </div>;
  }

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
        <section className={styles.elementCard}><span className={styles.elementLabel}>CONTACT LINE / LINK</span><a className={contactStyles.link} href="mailto:a.s.lozhkin@gmail.com">E-mail</a><code>ContactLines / link (footer, /contact)</code></section>
        <section className={styles.elementCard}><span className={styles.elementLabel}>CASE / TITLE</span><h2 className={storyStyles.title}><a href="/projects/birmarket/breaking-the-inertia">How design sped up company transformation</a></h2><code>ProjectStoryCard / title link</code></section>
      </div>
  </div>;
}
