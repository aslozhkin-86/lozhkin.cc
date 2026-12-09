"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";

import styles from "./ProductCloud.module.css";

/**
 * Slots on the 1920 × 542 design canvas, from the owner's layout in Figma node 48:8420 (Portfolio v4, 2026-12-08).
 * That frame is 1920 × 532 and the book starts 10 px above it, so every y here is the Figma y + 10.
 * Each slot is the visible object box; the PNG fills it. The laptop sits 28 px left and 20 px lower than in Figma,
 * and the drill moves faster than its size gives it (owner, 2026-12-08). `speed` overrides the size-based speed.
 */
const icons: readonly { name: string; alt: string; x: number; y: number; width: number; height: number; speed?: number }[] = [
  { name: "medicine", alt: "Medicine and health products", x: 12, y: 76, width: 122, height: 134 },
  { name: "washing_machine", alt: "Washing machine", x: 259, y: 176, width: 129, height: 131 },
  { name: "laptop", alt: "Laptop", x: 70, y: 263, width: 136, height: 131 },
  { name: "chair", alt: "Armchair", x: 560, y: 187, width: 128, height: 140 },
  { name: "teddy_bear", alt: "Teddy bear", x: 388, y: 328, width: 132, height: 163 },
  { name: "drill", alt: "Power drill", x: 770, y: 309, width: 94, height: 113, speed: 0.85 },
  { name: "shirt", alt: "Clothing", x: 909, y: 53, width: 143, height: 180 },
  { name: "drink", alt: "Food and drinks", x: 988, y: 332, width: 169, height: 180 },
  { name: "makeup", alt: "Cosmetics", x: 1177, y: 153, width: 129, height: 143 },
  { name: "bicycle", alt: "Bicycle", x: 1382, y: 252, width: 279, height: 263 },
  { name: "book", alt: "Book", x: 1395, y: 0, width: 121, height: 151 },
  { name: "tv", alt: "Television", x: 1713, y: 167, width: 182, height: 163 },
];

export const PRODUCT_CLOUD_DEFAULT_MOTION = {
  travel: 320,
  depthSpread: 0.5,
} as const;

export type ProductCloudMotionSettings = {
  /** Left-to-right travel of a mid-sized image across the whole scroll pass, in 1920 px design pixels. */
  travel?: number;
  /** How strongly image size changes speed: larger images read as nearer and move faster. */
  depthSpread?: number;
};

/** Typical image size (square root of its area) that moves at exactly the base speed. */
const MID_SIZE = 130;

const speedFor = (width: number, height: number, depthSpread: number) =>
  Math.min(1.8, Math.max(0.5, 1 + (depthSpread * (Math.sqrt(width * height) - MID_SIZE)) / 26));

export function ProductCloud({
  travel = PRODUCT_CLOUD_DEFAULT_MOTION.travel,
  depthSpread = PRODUCT_CLOUD_DEFAULT_MOTION.depthSpread,
}: ProductCloudMotionSettings = {}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // The CSS view timeline moves the images where supported (see the CSS); this script is the fallback.
    if (CSS.supports("animation-timeline: view()")) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    // Publishes one scroll progress value; CSS turns it into each image's offset.
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) return;
      const bounds = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
      section.style.setProperty("--cloud-progress", progress.toFixed(4));
    };
    // Only while the section is on screen: measuring it on every scroll frame of the whole page cost a layout each time.
    const schedule = () => { if (visible && !frame) frame = window.requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(section);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.section} ref={sectionRef} style={{ "--cloud-travel": travel } as CSSProperties}>
      <h3>Consistent style and creation rules for 3D product imagery</h3>
      <div className={styles.viewport}>
        {icons.map(({ name, alt, x, y, width, height, speed: fixedSpeed }) => {
          const speed = fixedSpeed ?? speedFor(width, height, depthSpread);
          return (
            <span
              className={styles.icon}
              data-cloud-icon
              data-cloud-name={name}
              key={name}
              style={{
                "--icon-center": x + width / 2,
                "--icon-top": y,
                "--icon-width": width,
                "--icon-height": height,
                "--icon-speed": speed,
                zIndex: Math.round(speed * 10),
              } as CSSProperties}
            >
              <Image src={`/homepage/birmarket/product-cloud/${name}.png`} alt={alt} width={width * 2} height={height * 2} sizes={`${width}px`} draggable={false} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
