"use client";

import { useEffect, useRef } from "react";

import styles from "./ProjectList.module.css";

type M10FlowAnimationProps = {
  label: string;
  src: string;
};

/**
 * Renders a self-animating (SMIL) SVG and pauses it when it is off-screen
 * or when the visitor prefers reduced motion.
 */
export function M10FlowAnimation({ label, src }: M10FlowAnimationProps) {
  const objectRef = useRef<HTMLObjectElement>(null);

  useEffect(() => {
    const element = objectRef.current;
    if (!element) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const syncPlayback = () => {
      const svg = element.contentDocument?.documentElement as unknown as SVGSVGElement | undefined;
      if (!svg || typeof svg.pauseAnimations !== "function") return;
      if (motionPreference.matches) {
        svg.pauseAnimations();
        svg.setCurrentTime(0);
      } else if (visible) svg.unpauseAnimations();
      else svg.pauseAnimations();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });

    observer.observe(element);
    element.addEventListener("load", syncPlayback);
    motionPreference.addEventListener("change", syncPlayback);
    syncPlayback();
    return () => {
      observer.disconnect();
      element.removeEventListener("load", syncPlayback);
      motionPreference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <object
      ref={objectRef}
      aria-label={label}
      className={styles.m10Animation}
      data={src}
      role="img"
      tabIndex={-1}
      type="image/svg+xml"
    />
  );
}
