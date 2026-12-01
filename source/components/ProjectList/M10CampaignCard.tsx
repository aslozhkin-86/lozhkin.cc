"use client";

import Image from "next/image";
import { useState, type MouseEvent, type ReactNode } from "react";

import styles from "./ProjectList.module.css";

const BANNERS = [
  { src: "/homepage/m10/campaign/climber.png", width: 462, height: 907, className: styles.m10CampaignClimber, alt: "Cash loan ad: a climber looks at a hand holding banknotes" },
  { src: "/homepage/m10/campaign/loan.svg", width: 154, height: 303, className: styles.m10CampaignLoan, alt: "Cash loan ad: a hand holding banknotes, up to 25,000 manat in 2 minutes, with a Get an offer button" },
  { src: "/homepage/m10/campaign/click.png", width: 462, height: 907, className: styles.m10CampaignClick, alt: "Cash loan ad: a character in a hat next to a Click button" },
  { src: "/homepage/m10/campaign/vat-refund.png", width: 1536, height: 369, className: styles.m10CampaignVat, alt: "VAT refund in seconds ad with a winged coin" },
];

/**
 * Figma node 1435:61683. At rest the composition is zoomed in on the loan banner;
 * hover (or a tap / keyboard toggle) pulls back to show the whole campaign.
 * The composition is laid out at its zoomed-in size and only shrinks, so the SVG stays sharp.
 */
export function M10CampaignCard({ caption }: { caption: ReactNode }) {
  const [open, setOpen] = useState(false);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    // Mouse users get the hover state; a click there should not pin it open.
    const keyboard = event.detail === 0;
    if (keyboard || window.matchMedia("(hover: none)").matches) setOpen((value) => !value);
  };

  return (
    <div className={`${styles.projectMedia} ${styles.m10Card} ${styles.m10Campaign}`} data-open={open || undefined}>
      {caption}
      <div className={styles.m10Art}>
        <div className={styles.m10CampaignStage}>
          {BANNERS.map((banner) => (
            <Image
              key={banner.src}
              alt={banner.alt}
              className={`${styles.m10CampaignBanner} ${banner.className}`}
              draggable={false}
              height={banner.height}
              src={banner.src}
              width={banner.width}
            />
          ))}
        </div>
      </div>
      <button
        aria-label="Show all campaign banners"
        aria-pressed={open}
        className={styles.m10CampaignToggle}
        onClick={toggle}
        type="button"
      />
    </div>
  );
}
