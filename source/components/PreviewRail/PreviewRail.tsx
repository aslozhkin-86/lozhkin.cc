"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, type ReactElement, type ReactNode } from "react";

import styles from "./PreviewRail.module.css";

const SPEED = 18; // px per second: slow enough to read as a hint, not a carousel
const START_DELAY = 1200; // after the hero has entered
const IDLE_RESUME = 2500; // after the visitor's last hover, touch, wheel or scroll
const PAGE_SCROLL_RESUME = 600; // after the page itself stops scrolling
const TOUCH_SETTLE = 150; // no scroll events for this long: a touch swipe and its momentum have ended

/**
 * A row of preview cards: the hero's projects and the Speaking events. It loops: the cards repeat endlessly in both directions. The row holds three
 * identical sets (or more, via `copies`, for a short row: the screen must stay narrower than half of all the copies)
 * and keeps the visitor in the middle one, jumping by one set width (invisibly) when they scroll
 * half a set into a neighbouring copy. The copies are hidden from screen readers and keyboard focus.
 * It drifts slowly sideways to show that it scrolls. Any hover, touch, focus, wheel, drag or manual scroll pauses
 * it; it resumes from there after a short idle. Page scrolling pauses it too. A touch swipe jumps between copies only
 * once its momentum has ended, because iOS Safari stops a gliding row whenever the script moves it. With a mouse, the row can be dragged sideways with the left button
 * held; it glides on briefly after release. The drift is off when reduced motion is requested or while the row is
 * out of view. Callers set the gap and side insets through `--rail-gap` and `--rail-inset` on their class.
 */
export function PreviewRail({ className, label, copies = 3, children }: { className?: string; label: string; copies?: number; children: ReactNode }) {
  const middle = Math.floor(copies / 2);

  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    let holdUntil = performance.now() + START_DELAY;
    let hovered = false;
    let visible = false;

    /* One set of cards: from the first card to the first card of the next copy. */
    let setWidth = 0;
    const measure = () => {
      const items = rail.children;
      const count = items.length / copies;
      const first = items[0] as HTMLElement | undefined;
      const next = items[count] as HTMLElement | undefined;
      const previous = setWidth;
      setWidth = first && next ? next.offsetLeft - first.offsetLeft : 0;
      if (!setWidth) return;
      // Start in the middle copy, or keep the same place in it after a resize.
      const offset = previous ? rail.scrollLeft - previous * middle : 0;
      rail.scrollLeft = setWidth * middle + offset;
      position = rail.scrollLeft;
    };
    let position = 0;
    let drag: { id: number; x: number; scroll: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null = null;

    /* Back to the middle copy when the visitor reaches half a set into an outer one. */
    const wrap = () => {
      if (!setWidth) return;
      let shift = 0;
      if (rail.scrollLeft < setWidth * (middle - 0.5)) shift = setWidth;
      else if (rail.scrollLeft > setWidth * (middle + 0.5)) shift = -setWidth;
      if (!shift) return;
      rail.scrollLeft += shift;
      position += shift;
      if (drag) drag.scroll += shift;
    };

    /*
     * A touch swipe glides on after the finger lifts. iOS Safari stops that glide whenever the script sets scrollLeft,
     * so from touchstart until the row has settled the loop does not jump and the drift stays paused.
     */
    let touching = false;
    let touchScroll = false;
    let settle = 0;
    const settled = () => {
      settle = 0;
      if (touching) return;
      touchScroll = false;
      wrap();
      pause();
    };
    const waitToSettle = () => {
      clearTimeout(settle);
      settle = window.setTimeout(settled, TOUCH_SETTLE);
    };
    const touchStart = () => {
      touching = true;
      touchScroll = true;
      clearTimeout(settle);
      pause();
    };
    const touchEnd = () => {
      touching = false;
      pause();
      waitToSettle();
    };
    const scrolled = () => {
      if (touchScroll) waitToSettle();
      else wrap();
    };
    /* The page itself is scrolling: leave the row alone until it stops. */
    const pageScrolled = () => {
      holdUntil = Math.max(holdUntil, performance.now() + PAGE_SCROLL_RESUME);
    };

    const running = () => visible && !hovered && !reducedMotion.matches && !document.hidden;

    const tick = (now: number) => {
      frame = 0;
      if (!running()) return;
      const elapsed = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (touchScroll || rail.querySelector("[data-active]")) holdUntil = now + IDLE_RESUME; // a swipe or a tapped card stays put
      if (setWidth && now >= holdUntil) {
        // The visitor scrolled: continue from where they left it.
        if (Math.abs(rail.scrollLeft - position) > 2) position = rail.scrollLeft;
        position += (SPEED * elapsed) / 1000;
        rail.scrollLeft = position;
        wrap();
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

    /* Keyboard focus brings the whole card into view; browsers leave a partly visible card where it is. */
    const focusIn = (event: FocusEvent) => {
      enter();
      const target = event.target as HTMLElement;
      if (!target.matches(":focus-visible")) return; // a mouse press during a drag must not start a scroll
      target.closest("li")?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
    };

    /* Mouse drag. A drag of more than a few pixels swallows the click, so letting go over a card does not open it. */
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

    // The copies stay out of the tab order (aria-hidden on their items keeps them from screen readers).
    for (const item of Array.from(rail.querySelectorAll<HTMLElement>("[data-loop-copy] :is(a, button, [tabindex])"))) item.tabIndex = -1;
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(rail);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(rail);

    rail.addEventListener("scroll", scrolled, { passive: true });
    window.addEventListener("scroll", pageScrolled, { passive: true });
    rail.addEventListener("pointerenter", enter);
    rail.addEventListener("pointerleave", leave);
    rail.addEventListener("focusin", focusIn);
    rail.addEventListener("focusout", leave);
    rail.addEventListener("touchstart", touchStart, { passive: true });
    rail.addEventListener("touchend", touchEnd, { passive: true });
    rail.addEventListener("touchcancel", touchEnd, { passive: true });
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
      resize.disconnect();
      clearTimeout(settle);
      rail.removeEventListener("scroll", scrolled);
      window.removeEventListener("scroll", pageScrolled);
      rail.removeEventListener("pointerenter", enter);
      rail.removeEventListener("pointerleave", leave);
      rail.removeEventListener("focusin", focusIn);
      rail.removeEventListener("focusout", leave);
      rail.removeEventListener("touchstart", touchStart);
      rail.removeEventListener("touchend", touchEnd);
      rail.removeEventListener("touchcancel", touchEnd);
      rail.removeEventListener("wheel", pause);
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerup", up);
      rail.removeEventListener("pointercancel", up);
      rail.removeEventListener("dragstart", preventNativeDrag);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [copies, middle]);

  const items = Children.toArray(children);
  const copy = (index: number) =>
    items.map((item) =>
      isValidElement(item)
        ? cloneElement(item as ReactElement<Record<string, unknown>>, {
            key: `${index}-${item.key}`,
            ...(index === middle ? {} : { "aria-hidden": true, "data-loop-copy": "" }),
          })
        : item,
    );

  return (
    <ul ref={ref} className={[styles.rail, className].filter(Boolean).join(" ")} aria-label={label}>
      {Array.from({ length: copies }, (_, index) => copy(index))}
    </ul>
  );
}
