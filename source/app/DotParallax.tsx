"use client";

import { useEffect, useRef } from "react";

import styles from "./page.module.css";

const scrollRatio = 0.18;

/**
 * The fixed dot layer moves upward at 18% of scroll speed, wrapping every dot spacing (see page.module.css).
 * Where CSS scroll-driven animations exist, the browser moves it from the scroll position itself; this script only
 * tells the CSS how many dot spacings the page's scroll range covers (--dot-cycles). A script that moves the layer
 * on scroll events trails iOS Safari's scrolling by a frame or two, which made the dots stutter on iPhones.
 * Older browsers keep that script as a fallback.
 */
export function DotParallax() {
  const dots = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = dots.current;
    if (!layer) return;

    const dotSpacing = Number.parseFloat(window.getComputedStyle(layer).getPropertyValue("--dot-spacing")) || 110;

    if (CSS.supports("animation-timeline: scroll()")) {
      // One animation cycle moves the layer up by one dot spacing; the page's scroll range holds this many of them.
      const measure = () => {
        const range = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        layer.style.setProperty("--dot-cycles", ((range * scrollRatio) / dotSpacing).toFixed(4));
      };
      measure();
      const resize = new ResizeObserver(measure);
      resize.observe(document.body);
      window.addEventListener("resize", measure);
      return () => {
        resize.disconnect();
        window.removeEventListener("resize", measure);
      };
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      // Clamped: Safari reports a negative scrollY while the page bounces past its top.
      const offset = reducedMotion.matches ? 0 : (Math.max(0, window.scrollY) * scrollRatio) % dotSpacing;
      layer.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div aria-hidden="true" className={styles.dotGrid} ref={dots} />;
}
