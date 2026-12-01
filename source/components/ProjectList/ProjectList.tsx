import type { ReactNode } from "react";
import Image from "next/image";
import { HoverTiltIcon } from "../HoverTiltIcon";

import { M10CampaignCard } from "./M10CampaignCard";
import { M10CardFace } from "./M10CardFace";
import { M10FlowAnimation } from "./M10FlowAnimation";
import { ProjectPreviewVideo } from "./ProjectPreviewVideo";
import { BirmarketVision } from "../BirmarketVision/BirmarketVision";
import { BirmarketFeature } from "../BirmarketFeature/BirmarketFeature";
import { BirmarketAudit } from "../BirmarketAudit/BirmarketAudit";
import { StoreProof } from "../StoreProof/StoreProof";
import { YandexDeliveryVideo } from "./YandexDeliveryVideo";
import { YandexJourney } from "./YandexJourney";
import styles from "./ProjectList.module.css";

export function ProjectList() {
  return (
    <section className={styles.section} aria-label="Featured projects">
      <div className={styles.projects}>
        <BirmarketVision />
        <BirmarketFeature />
        <BirmarketAudit />
        <div className={styles.projectItems}>
          <div className={styles.content}>
            <article className={styles.project} id="m10">
              <div className={styles.projectInfo}>
                <HoverTiltIcon src="/homepage/project-pins/m10.png" label="m10" />
                <h2 className={styles.projectTitle}>Digital wallet m10</h2>
                <p className={styles.description}>I led m10’s design from day one, with one goal: a finance app unlike anything else on the market. I built the team and design culture, and shaped the core flows, design system and visual language.</p>
                <p className={styles.description}>m10 reached 700K monthly active users in 18 months, becoming Azerbaijan’s third-largest finance app, and later grew to 2M registered users.</p>
              </div>
              <div className={styles.m10MediaGrid}>
                <div className={styles.projectMedia}>
                  <ProjectPreviewVideo />
                </div>
                <M10CampaignCard caption={<M10CardCaption title="Visual Style & Communication Guidelines Update">Digital ad CTR +20%</M10CardCaption>} />
                <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Store}`}>
                  <Image alt="App of the Day on the App Store" className={styles.m10StoreAward} src="/homepage/m10/app-of-the-day.svg" width={209} height={74} />
                  <p className={styles.m10StoreText}>4.9 App Store, 4.6 Google Play<br />#1 in Finance in both stores</p>
                  <Image alt="" className={styles.m10Mascot} src="/homepage/m10/mascot.svg" width={307} height={226} />
                </div>
                <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Blue}`}>
                  <M10CardCaption title="Transfer Flow Redesign">−40% support requests about transfers</M10CardCaption>
                  <Image alt="m10 Transfers screen with recent transfers" className={styles.m10Transfers} src="/homepage/m10/transfers.png" width={720} height={872} sizes="(max-width: 1079px) 62vw, 360px" />
                </div>
                <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Blue}`}>
                  <M10CardCaption title="Payment Templates and Reminders">Payments +80%, retention +11%<br />82% of payments made via templates within 3 months</M10CardCaption>
                  <Image alt="Upcoming payments with reminders for a loan, a phone bill and rent" className={styles.m10Reminders} src="/homepage/m10/reminders.png" width={720} height={624} sizes="(max-width: 1079px) 62vw, 360px" />
                </div>
                <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Flows}`}>
                  <M10CardCaption title="Animation in Key User Flows" />
                  <div className={styles.m10Art}>
                    <div className={styles.m10Animations}>
                      <M10FlowAnimation label="Folder with documents" src="/homepage/m10/animations/documents-folder.svg" />
                      <M10FlowAnimation label="Coin with a checkmark" src="/homepage/m10/animations/coin-flip.svg" />
                      <M10FlowAnimation label="Heart rate monitor" src="/homepage/m10/animations/heart-monitor.svg" />
                      <M10FlowAnimation label="Signature" src="/homepage/m10/animations/signature.svg" />
                    </div>
                  </div>
                </div>
                <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Green}`}>
                  <div className={styles.m10Photo}>
                    <Image alt="m10 digital card screen with balance and card controls" className={styles.projectImage} src="/homepage/m10/digital-card.webp" width={1536} height={1938} sizes="(max-width: 1079px) calc(100vw - 48px), 576px" />
                    <M10CardFace />
                  </div>
                  <M10CardCaption title="Digital Card">92% activation rate • 20× more in-store payments</M10CardCaption>
                </div>
              </div>
            </article>

            <article className={styles.project} id="yandex-market">
              <div className={styles.projectInfo}>
                <HoverTiltIcon src="/homepage/project-pins/market.png" label="Yandex Market" />
                <h2 className={styles.projectTitle}>Yandex Market</h2>
                <p className={styles.description}>I led the end-to-end purchase experience, from cart and checkout through delivery, tracking and returns. I created shared patterns that helped more than 10 product teams keep the journey consistent.</p>
              </div>
              <StoreProof
                ariaLabel="Yandex Market store recognition and ratings"
                variant="homepage"
                awardSrc="/projects/m10/app-store-award.svg"
                awardWidth={131}
                ratings={[{ value: "4.9", store: "App Store" }, { value: "4.4", store: "Google Play" }]}
              />
              <div className={styles.yandexContent}>
                <div className={styles.yandexTeaser}>
                  <Image alt="Yandex Market cart designs on desktop and mobile" className={styles.projectImage} src="/homepage/yandex/teaser.png" width={1740} height={1110} sizes="(max-width: 1079px) calc(100vw - 48px), 1160px" />
                </div>
                <YandexJourney />
                <YandexDeliveryVideo />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function M10CardCaption({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={styles.m10Caption}>
      <h3 className={styles.m10CaptionTitle}>{title}</h3>
      {children ? <p className={styles.m10CaptionText}>{children}</p> : null}
    </div>
  );
}
