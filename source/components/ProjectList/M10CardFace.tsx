"use client";

import { useEffect, useRef } from "react";

import styles from "./ProjectList.module.css";

/**
 * Plays the owner's card-face Lottie over the Digital Card image.
 * Loads the player only near the viewport, plays while visible,
 * and holds the first frame under reduced motion.
 */
export function M10CardFace() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: import("lottie-web").AnimationItem | undefined;
    let visible = false;
    let cancelled = false;

    const syncPlayback = () => {
      if (!animation) return;
      if (motionPreference.matches) animation.goToAndStop(0, true);
      else if (visible) animation.play();
      else animation.pause();
    };

    const load = async () => {
      const { default: lottie } = await import("lottie-web/build/player/lottie_light");
      if (cancelled) return;
      animation = lottie.loadAnimation({
        container,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: "/homepage/m10/card-face.json",
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
      });
      animation.addEventListener("DOMLoaded", syncPlayback);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !animation) void load();
      syncPlayback();
    }, { rootMargin: "200px 0px" });

    observer.observe(container);
    motionPreference.addEventListener("change", syncPlayback);
    return () => {
      cancelled = true;
      observer.disconnect();
      motionPreference.removeEventListener("change", syncPlayback);
      animation?.destroy();
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className={styles.m10CardFace} />;
}
