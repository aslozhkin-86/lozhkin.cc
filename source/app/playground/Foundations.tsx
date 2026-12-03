"use client";

import { useEffect, useState } from "react";

import styles from "./playground.module.css";

type ColorStyle = { name: string; token: string };

const colorGroups: { title: string; description: string; colors: ColorStyle[] }[] = [
  {
    title: "Portfolio v4",
    description: "Figma Portfolio v4 colors. New homepage blocks use only these.",
    colors: [
      { name: "v4 black", token: "--v4-color-black" },
      { name: "v4 white", token: "--v4-color-white" },
      { name: "v4 gray", token: "--v4-color-gray" },
      { name: "v4 white 10%", token: "--v4-color-white-10" },
      { name: "v4 white 40%", token: "--v4-color-white-40" },
      { name: "v4 lime", token: "--v4-color-lime" },
      { name: "v4 graphite", token: "--v4-color-graphite" },
      { name: "v4 placeholder", token: "--v4-color-placeholder" },
      { name: "v4 card scrim", token: "--v4-color-scrim" },
      { name: "v4 background dots", token: "--v4-color-dot" },
    ],
  },
  {
    title: "Core and text",
    description: "Shared by the homepage, project pages, and their cards.",
    colors: [
      { name: "Black / background", token: "--color-black" },
      { name: "White / primary text", token: "--color-white" },
      { name: "Text secondary", token: "--color-text-secondary" },
      { name: "Inverse text", token: "--color-text-inverse" },
      { name: "Inverse text secondary", token: "--color-text-inverse-secondary" },
      { name: "Accent", token: "--color-accent" },
      { name: "Project action lime", token: "--color-action-lime" },
    ],
  },
  {
    title: "Surfaces and details",
    description: "Supporting roles for panels, project cards, actions, and the dot grid.",
    colors: [
      { name: "Panel", token: "--color-panel" },
      { name: "Placeholder", token: "--color-placeholder" },
      { name: "Light card", token: "--color-card-light" },
      { name: "Pending card", token: "--color-card-pending" },
      { name: "Blue action", token: "--color-action-blue" },
      { name: "Action surface", token: "--color-action-surface" },
      { name: "Media mint", token: "--color-media-mint" },
      { name: "Contained image", token: "--color-image-contain" },
      { name: "Background dots", token: "--color-dot" },
    ],
  },
];

type TypeStyle = {
  name: string;
  detail: string;
  sample: string;
  family: string;
  size: string;
  lineHeight: string;
  weight?: string | number;
  letterSpacing?: string;
  transform?: "uppercase";
};

const v4TypeStyles: TypeStyle[] = [
  { name: "v4 Heading", detail: "Bricolage Grotesque ExtraBold · 68 / 70 · mobile 48 / 48", sample: "I am Alex, product design lead", family: "var(--v4-font-display)", size: "var(--v4-type-heading-size)", lineHeight: "var(--v4-type-heading-line-height)", weight: "var(--v4-type-heading-weight)" },
  { name: "v4 Body", detail: "Inter Medium · 22 / 24 · −2%", sample: "We audited the main shopping journeys to see where people got stuck.", family: "var(--v4-font-text)", size: "var(--v4-type-body-size)", lineHeight: "var(--v4-type-body-line-height)", weight: "var(--v4-type-text-weight)", letterSpacing: "var(--v4-type-body-letter-spacing)" },
  { name: "v4 Navigation", detail: "Inter Medium · 18 / 20 · −2%", sample: "Contact   LinkedIn   For agents", family: "var(--v4-font-text)", size: "var(--v4-type-nav-size)", lineHeight: "var(--v4-type-nav-line-height)", weight: "var(--v4-type-text-weight)", letterSpacing: "var(--v4-type-nav-letter-spacing)" },
  { name: "v4 Caption", detail: "Inter Medium · 14 / 16 · −1%", sample: "Marketplace · B2C", family: "var(--v4-font-text)", size: "var(--v4-type-caption-size)", lineHeight: "var(--v4-type-caption-line-height)", weight: "var(--v4-type-text-weight)", letterSpacing: "var(--v4-type-caption-letter-spacing)" },
];

const typeStyles: TypeStyle[] = [
  { name: "Display", detail: "Instrument Serif · 64 / 80", sample: "A better way forward", family: "var(--font-family-serif)", size: "var(--type-display-size)", lineHeight: "var(--type-display-line-height)" },
  { name: "Heading", detail: "Instrument Serif · 48 / 56", sample: "Selected work, made together.", family: "var(--font-family-serif)", size: "var(--type-heading-size)", lineHeight: "var(--type-heading-line-height)", weight: "var(--type-heading-weight)", letterSpacing: "var(--type-heading-letter-spacing)" },
  { name: "Subheading", detail: "Instrument Serif · 36 / 44", sample: "From insight to action", family: "var(--font-family-serif)", size: "var(--type-subheading-size)", lineHeight: "var(--type-subheading-line-height)" },
  { name: "Mobile heading", detail: "Instrument Serif · responsive", sample: "Selected work", family: "var(--font-family-serif)", size: "var(--type-mobile-heading-size)", lineHeight: "var(--type-mobile-heading-line-height)" },
  { name: "Feature title", detail: "Inter Bold · 40 / 48", sample: "What changed", family: "var(--font-family-sans)", size: "var(--type-feature-size)", lineHeight: "var(--type-feature-line-height)", weight: "var(--type-body-bold-weight)" },
  { name: "Card title", detail: "Inter Bold · 24 / 28", sample: "A measurable result", family: "var(--font-family-sans)", size: "var(--type-card-title-size)", lineHeight: "var(--type-card-title-line-height)", weight: "var(--type-body-bold-weight)" },
  { name: "Lead", detail: "Inter Medium · 22 / 30", sample: "The first step was to understand the real problem, together with the team.", family: "var(--font-family-sans)", size: "var(--type-lead-size)", lineHeight: "var(--type-lead-line-height)", weight: 500 },
  { name: "Body", detail: "Inter · 18 / 26", sample: "Research, product thinking, and visual design came together in a clearer experience.", family: "var(--font-family-sans)", size: "var(--type-body-size)", lineHeight: "var(--type-body-line-height)", letterSpacing: "var(--type-body-letter-spacing)" },
  { name: "Body bold", detail: "Inter Bold · 18 / 26", sample: "Design that moves the work forward.", family: "var(--font-family-sans)", size: "var(--type-body-size)", lineHeight: "var(--type-body-line-height)", weight: "var(--type-body-bold-weight)", letterSpacing: "var(--type-body-letter-spacing)" },
  { name: "Small / metadata", detail: "Inter · 14 / 22", sample: "2023–2025 · Product design and leadership", family: "var(--font-family-sans)", size: "var(--type-small-size)", lineHeight: "var(--type-small-line-height)" },
  { name: "Label", detail: "Inter · 12 / 22 · uppercase", sample: "RESEARCH / DESIGN / DELIVERY", family: "var(--font-family-sans)", size: "var(--type-label-size)", lineHeight: "var(--type-label-line-height)", letterSpacing: "var(--type-label-letter-spacing)", transform: "uppercase" },
  { name: "Handwritten accent", detail: "LORE Alternates · 32", sample: "Swipe & explore ↗", family: "var(--font-family-marker)", size: "32px", lineHeight: "1.1" },
];

export function Foundations() {
  const [resolvedColors, setResolvedColors] = useState<Record<string, string>>({});

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const root = getComputedStyle(document.documentElement);
      const values: Record<string, string> = {};
      for (const group of colorGroups) {
        for (const color of group.colors) values[color.token] = root.getPropertyValue(color.token).trim();
      }
      setResolvedColors(values);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <header className={styles.intro}>
        <div className={styles.topline}><span>LOZHKIN.CC / PLAYGROUND</span><span>LOCAL WORKSPACE</span></div>
        <span className={styles.pageIndex}>01 / FOUNDATIONS</span>
        <h1>The visual<br /><em>language.</em></h1>
        <p>One shared set of color roles and text styles for the homepage and project pages. These samples read the same tokens as the live components.</p>
        <div className={styles.introLinks}><a className={styles.jumpLink} href="#type">Explore type <span aria-hidden="true">↘</span></a><a className={styles.jumpLink} href="#colors">Explore colors <span aria-hidden="true">↘</span></a></div>
      </header>

      <section className={styles.section} id="type" aria-labelledby="type-title">
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>01 / FOUNDATIONS</span><h2 id="type-title">Typography</h2></div>
          <p>Each row shows a recurring role from the shared type scale.</p>
        </div>
        <div className={styles.foundationGroup}>
          <div className={styles.groupHeading}><h3>Portfolio v4</h3><p>Figma Portfolio v4 text styles. New homepage blocks use only these.</p></div>
          <div className={styles.typeList}>
            {v4TypeStyles.map((type) => (
              <div className={styles.typeRow} key={type.name}>
                <div className={styles.typeMeta}><strong>{type.name}</strong><span>{type.detail}</span></div>
                <p className={styles.typeSample} style={{ fontFamily: type.family, fontSize: type.size, lineHeight: type.lineHeight, fontWeight: type.weight ?? 400, letterSpacing: type.letterSpacing }}>{type.sample}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.foundationGroup}>
          <div className={styles.groupHeading}><h3>Shared type scale</h3><p>Instrument Serif, Inter, and the handwritten LORE accent.</p></div>
          <div className={styles.typeList}>
            {typeStyles.map((type) => (
              <div className={styles.typeRow} key={type.name}>
                <div className={styles.typeMeta}><strong>{type.name}</strong><span>{type.detail}</span></div>
                <p className={styles.typeSample} style={{ fontFamily: type.family, fontSize: type.size, lineHeight: type.lineHeight, fontWeight: type.weight ?? 400, letterSpacing: type.letterSpacing, textTransform: type.transform }}>{type.sample}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="colors" aria-labelledby="colors-title">
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>01 / FOUNDATIONS</span><h2 id="colors-title">Color styles</h2></div>
          <p>Swatches use the shared CSS tokens from the live site.</p>
        </div>
        {colorGroups.map((group) => (
          <div className={styles.foundationGroup} key={group.title}>
            <div className={styles.groupHeading}><h3>{group.title}</h3><p>{group.description}</p></div>
            <div className={styles.colorGrid}>
              {group.colors.map((color) => {
                return <div className={styles.colorCard} key={color.token}>
                  <div className={styles.colorSwatch} style={{ backgroundColor: `var(${color.token})` }} />
                  <div className={styles.colorMeta}><strong>{color.name}</strong><span>{resolvedColors[color.token] || "Loading color…"}</span><code>{color.token}</code></div>
                </div>;
              })}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
