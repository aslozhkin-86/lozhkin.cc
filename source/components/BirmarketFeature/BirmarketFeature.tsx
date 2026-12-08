import Image from "next/image";

import { CaseHeader } from "../CaseHeader";
import { BannerSwitcher } from "./BannerSwitcher";
import { BirmarketIntro } from "./BirmarketIntro";
import { LogoUpdateVideo } from "./LogoUpdateVideo";
import { ProductCloud } from "./ProductCloud";

import styles from "./BirmarketFeature.module.css";

/*
 * Brand grid from the Portfolio v4 case grid (Figma 34:1267, owner's choice 2026-12-08): a narrow and a wide card,
 * then three equal cards, all 440 px tall at 1160: the logo-update video, the campaign banners, the new app icon on a
 * home screen, the new main screen and the task text. Then the 3D cloud.
 */
export function BirmarketFeature() {
  return (
    <section className={styles.section} id="birmarket" aria-labelledby="birmarket-feature-title">
      <CaseHeader title="Brand refresh for Birmarket" titleId="birmarket-feature-title" columns={[<BirmarketIntro key="intro" />]} />
      <div className={styles.gallery}>
        <div className={styles.slot} data-slot="brand-1"><LogoUpdateVideo /></div>
        <div className={`${styles.slot} ${styles.wideSlot}`} data-slot="brand-2"><BannerSwitcher /></div>
        <div className={styles.slot} data-slot="brand-3">
          <Image className={styles.slotMedia} src="/homepage/birmarket/brand/icon-preview.png" width={763} height={880} alt="The new violet Birmarket icon on an iPhone home screen" sizes="(max-width: 1079px) calc(100vw - 32px), 381px" />
        </div>
        <div className={styles.slot} data-slot="brand-4">
          <Image className={styles.slotMedia} src="/homepage/birmarket/brand/new-main.png" width={763} height={880} alt="The Birmarket app main screen in the new violet and lime colours" sizes="(max-width: 1079px) calc(100vw - 32px), 381px" />
        </div>
        <div className={styles.slot} data-slot="brand-5">
          <p className={styles.slotText}>I brought the Refresh brand into the app, refining its colors, contrast, and shapes to keep the style readable and recognizable even at small sizes</p>
        </div>
        <ProductCloud />
      </div>
    </section>
  );
}
