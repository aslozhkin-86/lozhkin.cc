import { ProjectPreviewCard, type ProjectPreviewCardProps } from "../ProjectPreviewCard";
import Image from "next/image";
import type { CSSProperties } from "react";

import { smoothClipPath } from "../SmoothCorners/smoothCorners";
import styles from "./HomeHero.module.css";
import { PreviewRail } from "../PreviewRail";

const photo = (name: string) => ({ src: `/homepage/previews/${name}.jpg`, alt: "", width: 600, height: 800 });

/* Figma portrait: 120 px with 20 px corners; 88 px with 20 px corners below 1080 px (owner, 2026-12-04); 60% smoothing.
   clip-path cannot read CSS variables, so the radius is written here; --v4-radius-card in styles/tokens.css is its mobile twin. */
const portraitShape = {
  "--portrait-clip": smoothClipPath(120, 120, 20),
  "--portrait-clip-compact": smoothClipPath(88, 88, 20),
} as CSSProperties;

const scroll = "Scroll";
const goTo = "Go to";

/*
 * Figma "Portfolio v4" Section 2 (node 15:1656): one card per project. “Scroll” cards scroll to the project on this
 * page; “Go to” cards open another site; “Soon” cards have no link yet. Until the owner supplies their addresses, the
 * communication guidelines, delivery model, Bright View and map editor cards scroll to the matching section here instead.
 */
const previews: (ProjectPreviewCardProps & { key: string })[] = [
  { key: "birmarket-vision", title: "Birmarket 2027, a mobile concept that tackles long-standing user problems", tags: ["Marketplace"], href: "#birmarket-2027", linkLabel: scroll, image: photo("birmarket-vision") },
  { key: "birmarket-brand", title: "Birmarket brand refresh, carried into the app", tags: ["Brand"], href: "#birmarket", linkLabel: scroll, image: photo("birmarket-brand") },
  { key: "m10-guidelines", title: "Communication guidelines that immediately lifted digital ad CTR by 20%", tags: ["Guidelines"], href: "#m10", linkLabel: scroll, image: photo("m10-guidelines") },
  { key: "m10-illustrations", title: "Guidelines for creating and using illustrations", tags: ["Guidelines"], href: "https://dribbble.com/shots/27361693-m10-Illustration-Style-Guide", linkLabel: goTo, image: photo("m10-illustrations") },
  { key: "m10", title: "Digital wallet m10, with 700K monthly users in 18 months", tags: ["Fintech"], href: "#m10", linkLabel: scroll, image: photo("m10") },
  { key: "m10-brand", title: "Rebrand of the m10 digital wallet, from my DigitalHeights talk", tags: ["Brand"], href: "https://www.youtube.com/live/O_4V_bdwSB8?si=ZYEeleple7Oya2kz&t=3285", linkLabel: "Watch video", image: photo("m10-brand") },
  { key: "m10-digital-card", title: "Digital card that gives people nothing but fun", tags: ["Fintech"], linkLabel: "Soon", image: photo("m10-digital-card") },
  { key: "yandex-delivery", title: "One delivery model for Yandex Market, with clear rules for every option", tags: ["Marketplace"], href: "#yandex-market", linkLabel: scroll, image: photo("yandex-delivery") },
  { key: "dolfin", title: "White-label wealth management platform for the UK market", tags: ["Trading", "B2B"], href: "#dolfin-portfolio", linkLabel: scroll, image: photo("dolfin") },
  { key: "dota", title: "Live Dota 2 tournament stats in a Twitch extension", tags: ["Gaming"], href: "https://dribbble.com/shots/27360715-Live-analytics-for-Dota-2-tournaments", linkLabel: goTo, image: photo("dota") },
  { key: "bright-view", title: "Web app for deploying and managing HPC clusters", tags: ["Tools", "B2B"], href: "#bright-view", linkLabel: scroll, image: photo("bright-view") },
  { key: "yandex-maps", title: "Crowdsourced map editor for the Yandex Maps community", tags: ["Tools"], href: "#yandex-maps", linkLabel: scroll, image: photo("yandex-maps") },
];

/** Figma "Portfolio v4" header (nodes 1:444 and 1:451 desktop, 1:1178 and 1:1190 mobile). */
export function HomeHero() {
  return (
    <header className={styles.hero} aria-label="Introduction">
      <div className={styles.profile}>
        <span className={styles.portrait} style={portraitShape}>
          <Image src="/homepage/profile.jpg" alt="Alexander Lozhkin" width={240} height={240} sizes="120px" priority />
        </span>
        <h1 className={styles.title}>I’m Alex,<br />product design lead</h1>
        <div className={styles.experience} aria-label="Experience">
          <p>15 years in design</p>
          <p>6 years leading teams</p>
          <p>B2B, B2C, 0→1 &amp; scale</p>
        </div>
      </div>
      <PreviewRail className={styles.previews} label="Featured projects at a glance">
        {previews.map(({ key, ...card }) => (
          <li key={key}>
            <ProjectPreviewCard {...card} />
          </li>
        ))}
      </PreviewRail>
    </header>
  );
}
