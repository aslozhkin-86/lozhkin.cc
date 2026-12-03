"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 18; // px per second: slow enough to read as a hint, not a carousel
const START_DELAY = 1200; // after the hero has entered
const EDGE_PAUSE = 1600; // rest at each end before turning back
const IDLE_RESUME = 2500; // after the visitor's last hover, touch, wheel or scroll

/**
 * The hero's row of project cards. It drifts slowly sideways, back and forth, to show that it scrolls.
 * Any hover, touch, focus, wheel, drag or manual scroll pauses it; it resumes from there after a short idle.
 * With a mouse, the row can be dragged sideways with the left button held; it glides on briefly after release.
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
      if (rail.querySelector("[data-active]")) holdUntil = now + IDLE_RESUME; // a tapped card stays put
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

    /* Mouse drag. A drag of more than a few pixels swallows the click, so letting go over a card does not open it. */
    let drag: { id: number; x: number; scroll: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null = null;
    let glide = 0;
    const stopGlide = () => {
      cancelAnimationFrame(glide);
      glide = 0;
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      stopGlide();
      drag = { id: event.pointerId, x: event.clientX, scroll: rail.scrollLeft, moved: false, lastX: event.clientX, lastTime: event.timeStamp, velocity: 0 };
    };
    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 5) return;
        drag.moved = true;
        rail.setPointerCapture(event.pointerId);
        rail.dataset.dragging = "";
      }
      event.preventDefault();
      rail.scrollLeft = drag.scroll - dx;
      const dt = event.timeStamp - drag.lastTime;
      if (dt > 0) drag.velocity = (event.clientX - drag.lastX) / dt;
      drag.lastX = event.clientX;
      drag.lastTime = event.timeStamp;
    };
    const up = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { moved, velocity, lastTime } = drag;
      drag = null;
      delete rail.dataset.dragging;
      pause();
      if (!moved) return;
      const swallow = (click: MouseEvent) => {
        click.preventDefault();
        click.stopPropagation();
      };
      rail.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => rail.removeEventListener("click", swallow, { capture: true }), 0);
      // Glide on with the release speed (px per ms), easing out; a drag that ended at rest does not glide.
      let speed = event.timeStamp - lastTime > 80 || reducedMotion.matches ? 0 : -velocity;
      let previous = performance.now();
      const step = (now: number) => {
        const elapsed = now - previous;
        previous = now;
        rail.scrollLeft += speed * elapsed;
        speed *= Math.pow(0.94, elapsed / 16);
        glide = Math.abs(speed) > 0.02 ? requestAnimationFrame(step) : 0;
        pause();
      };
      if (speed) glide = requestAnimationFrame(step);
    };
    const preventNativeDrag = (event: DragEvent) => event.preventDefault();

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
    rail.addEventListener("pointerdown", down);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerup", up);
    rail.addEventListener("pointercancel", up);
    rail.addEventListener("dragstart", preventNativeDrag);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      stop();
      stopGlide();
      observer.disconnect();
      rail.removeEventListener("pointerenter", enter);
      rail.removeEventListener("pointerleave", leave);
      rail.removeEventListener("focusin", enter);
      rail.removeEventListener("focusout", leave);
      rail.removeEventListener("touchstart", pause);
      rail.removeEventListener("wheel", pause);
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerup", up);
      rail.removeEventListener("pointercancel", up);
      rail.removeEventListener("dragstart", preventNativeDrag);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <ul ref={ref} className={className} aria-label={label}>{children}</ul>;
}
