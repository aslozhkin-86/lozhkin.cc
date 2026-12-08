"use client";

import { useEffect, useRef } from "react";

import styles from "./BirmarketFeature.module.css";

const SRC = "/homepage/birmarket/brand/logo-update.mp4";
const FIRST_FRAME = "/homepage/birmarket/brand/logo-update-first.jpg";
const LAST_FRAME = "/homepage/birmarket/brand/logo-update-last.jpg";

/**
 * The owner's 4.6-second logo-update clip (old pink icon to the new violet one). It plays once each time at least
 * half of it comes into view and holds the new logo at the end. A click (or Enter/Space) replays it from the start.
 * Under reduced motion it shows the last frame and plays only when clicked.
 */
export function LogoUpdateVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const load = (video: HTMLVideoElement) => {
    if (!video.getAttribute("src")) video.src = SRC;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (reducedMotion.matches) {
        video.pause();
        video.poster = LAST_FRAME;
        return;
      }
      video.poster = FIRST_FRAME;
      if (visible) {
        load(video);
        if (video.ended) video.currentTime = 0;
        void video.play().catch(() => {});
      } else if (video.getAttribute("src")) {
        video.pause();
        video.currentTime = 0; // the next time it comes into view it plays from the old logo again
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: [0, 0.5] });

    observer.observe(video);
    reducedMotion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  // A deliberate replay, so it also plays under reduced motion.
  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    load(video);
    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  return (
    <button type="button" className={styles.replay} onClick={replay} aria-label="Replay the logo update: the old pink Birmarket app icon turning into the new violet one">
      <video ref={videoRef} className={styles.slotMedia} poster={FIRST_FRAME} muted playsInline preload="none" aria-hidden="true" />
    </button>
  );
}
