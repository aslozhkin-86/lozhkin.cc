"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Popup } from "../Popup";
import styles from "./BirmarketFeature.module.css";

export function BirmarketIntro() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <p>The <button ref={triggerRef} type="button" className={styles.oldLogoTrigger} aria-haspopup="dialog" aria-controls="birmarket-old-logo-gallery" onClick={() => setOpen(true)}>old logo</button> got lost in ads. The bright pink felt too narrow for a broad marketplace and worked poorly in the app. Marketing wanted to keep Birmarket recognizable. We reworked the brand system, then brought the refresh into the app for the first time.</p>
      <Popup
        id="birmarket-old-logo-gallery"
        title="Birmarket"
        label="Birmarket old logo gallery"
        open={open}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.oldLogoGrid}>
          <div className={styles.oldLogoLeft}>
            <Image src="/homepage/birmarket/old-logo-campaign.jpg" width={447} height={447} alt="Original pink Birmarket campaign with a phone mockup" sizes="(max-width: 700px) calc((100vw - 56px) / 2), 447px" />
            <Image src="/homepage/birmarket/old-logo-wordmark.jpg" width={447} height={447} alt="Original pink Birmarket wordmark" sizes="(max-width: 700px) calc((100vw - 56px) / 2), 447px" />
            <Image className={styles.oldLogoAdvert} src="/homepage/birmarket/old-logo-advert.jpg" width={902} height={601} alt="Original Birmarket promotional campaign with a presenter" sizes="(max-width: 700px) calc(100vw - 48px), 902px" />
          </div>
          <div className={styles.oldLogoRight}>
            <Image src="/homepage/birmarket/old-logo-app.jpg" width={447} height={720} alt="Birmarket app before the brand refresh" sizes="(max-width: 700px) calc((100vw - 56px) / 2), 447px" />
            <Image src="/homepage/birmarket/old-logo-promotion.jpg" width={447} height={447} alt="Original pink Birmarket discount promotion" sizes="(max-width: 700px) calc((100vw - 56px) / 2), 447px" />
          </div>
        </div>
      </Popup>
    </>
  );
}
