"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 18; // px per second: slow enough to read as a hint, not a carousel
const START_DELAY = 1200; // after the hero has entered
const EDGE_PAUSE = 1600; // rest at each end before turning back
const IDLE_RESUME = 2500; // after the visitor's last hover, touch, wheel or scroll

/**
 * The hero's row of project cards. It drifts slowly sideways, back and forth, to show that it scrolls.
 * Any hover, touch, focus, wheel or manual scroll pauses it; it resumes from there after a short idle.
 * Off when reduced motion is requested, while the row is out of view, or when everything fits.
 */
export function PreviewRail({ className, label, children }: { className?: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    let position = rail.scrollLeft;
    let direction = 1;
    let holdUntil = performance.now() + START_DELAY;
    let hovered = false;
    let visible = false;

    const running = () => visible && !hovered && !reducedMotion.matches && !document.hidden;

    const tick = (now: number) => {
      frame = 0;
      if (!running()) return;
      const elapsed = last ? Math.min(now - last, 64) : 0;
      last = now;
      const max = rail.scrollWidth - rail.clientWidth;
      if (max > 1 && now >= holdUntil) {
        // The visitor scrolled: continue from where they left it.
        if (Math.abs(rail.scrollLeft - position) > 2) position = rail.scrollLeft;
        position += (direction * SPEED * elapsed) / 1000;
        if (position >= max || position <= 0) {
          position = Math.min(Math.max(position, 0), max);
          direction = position >= max ? -1 : 1;
          holdUntil = now + EDGE_PAUSE;
        }
        rail.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && running()) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const pause = () => {
      position = rail.scrollLeft;
      holdUntil = performance.now() + IDLE_RESUME;
    };
    const enter = () => {
      hovered = true;
      stop();
    };
    const leave = () => {
      hovered = false;
      pause();
      start();
    };
    const sync = () => (running() ? start() : stop());

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(rail);

    rail.addEventListener("pointerenter", enter);
    rail.addEventListener("pointerleave", leave);
    rail.addEventListener("focusin", enter);
    rail.addEventListener("focusout", leave);
    rail.addEventListener("touchstart", pause, { passive: true });
    rail.addEventListener("wheel", pause, { passive: true });
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      stop();
      observer.disconnect();
      rail.removeEventListener("pointerenter", enter);
      rail.removeEventListener("pointerleave", leave);
      rail.removeEventListener("focusin", enter);
      rail.removeEventListener("focusout", leave);
      rail.removeEventListener("touchstart", pause);
      rail.removeEventListener("wheel", pause);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <ul ref={ref} className={className} aria-label={label}>{children}</ul>;
}
