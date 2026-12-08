"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import styles from "./BirmarketFeature.module.css";

const banners = [
  { name: "new-season", alt: "“New season” Birmarket banner with a woman in a lime puffer jacket" },
  { name: "winter-sale-phone", alt: "“Winter sale!” Birmarket banner with an orange phone at a reduced price" },
  { name: "black-friday", alt: "Black Friday Birmarket banner: “Prices smashed” on shattered black and violet" },
  { name: "new-jacket", alt: "“Oh my! This new jacket” Birmarket banner with a mirror selfie in a brown jacket" },
] as const;

/**
 * The owner's four campaign banners in the wide brand card. They change one after another as the card scrolls
 * through the viewport. With a mouse, the pointer's horizontal position picks the banner instead: the left edge
 * shows the first, the right edge the last. Leaving the card hands control back to scrolling. Banners change with
 * a 60 ms dissolve (instant under reduced motion).
 */
export function BannerSwitcher() {
  const rootRef = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;

    // From the card's top entering at the bottom of the screen to its bottom leaving at the top.
    const update = () => {
      frame = 0;
      if (hovering.current) return;
      const bounds = root.getBoundingClientRect();
      const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      setActive(Math.min(banners.length - 1, Math.max(0, Math.floor(progress * banners.length))));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hovering.current = true;
    const bounds = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - bounds.left) / bounds.width;
    setActive(Math.min(banners.length - 1, Math.max(0, Math.floor(share * banners.length))));
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hovering.current = false;
    window.dispatchEvent(new Event("scroll")); // re-sync to the scroll position
  };

  return (
    <div ref={rootRef} className={styles.banners} role="group" aria-label="Birmarket campaign banners" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {banners.map(({ name, alt }, index) => (
        <Image
          key={name}
          className={styles.banner}
          data-active={index === active ? "" : undefined}
          aria-hidden={index === active ? undefined : true}
          src={`/homepage/birmarket/brand/banners/${name}.jpg`}
          alt={alt}
          width={1157}
          height={660}
          sizes="(max-width: 1079px) calc(100vw - 32px), 771px"
          draggable={false}
        />
      ))}
    </div>
  );
}
