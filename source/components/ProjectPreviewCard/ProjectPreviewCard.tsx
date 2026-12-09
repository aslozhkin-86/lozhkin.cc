"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref } from "react";

import { smoothClipPath } from "../SmoothCorners/smoothCorners";
import { Tag } from "../Tag";
import styles from "./ProjectPreviewCard.module.css";

export type ProjectPreviewCardProps = {
  /** Cover image. Without it the card shows the placeholder fill. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown over the blurred image on hover (Figma state=Hover). Line breaks inside it are kept. */
  title?: ReactNode;
  /** With a title, only the first row of tags shows until hover; tags on later rows appear with the title. */
  tags?: readonly string[];
  /** Project anchor, page or external address (opens in a new tab). Without it the card is not a link. */
  href?: string;
  /**
   * Label in the top-right corner, shown with the title on hover: “Scroll →” for a same-page anchor, “Go to →” for
   * another site (Figma node 5:82). Without an href it is a status such as “Soon”, dimmed and with no arrow.
   */
  linkLabel?: string;
};

/*
 * 270 × 360 with 24 px corners, and 240 × 320 with 20 px corners below 1080 px; 60% smoothing (owner, 2026-12-04).
 * clip-path cannot read CSS variables, so the radii repeat --v4-radius-card from styles/tokens.css: change both together.
 */
const shape = {
  "--card-clip": smoothClipPath(270, 360, 24),
  "--card-clip-compact": smoothClipPath(240, 320, 20),
} as CSSProperties;

/* Progressive blur (Figma: 0 at the top, 60 at the bottom): seven compounding layers, see the CSS. */
const blurLayers = [1, 2, 3, 4, 5, 6, 7];

/** Scrolls to a same-page anchor smoothly (instantly under reduced motion) and records the hash without a jump. */
function scrollToAnchor(hash: string) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  history.pushState(null, "", hash);
  return true;
}

/** Figma "Portfolio v4" card preview (node 1:363): Default and Hover states. */
export function ProjectPreviewCard({ image, title, tags = [], href, linkLabel }: ProjectPreviewCardProps) {
  const contentRef = useRef<HTMLSpanElement>(null);
  const firstTagRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  /* Touch screens have no hover: the first tap shows the Hover state, the second follows the link. */
  const [active, setActive] = useState(false);

  /*
   * The seven blur layers exist only while the card is hovered, focused or tapped. Each backdrop-filter layer is
   * composited even when transparent, and the looping rails hold about sixty cards, which stalled scrolling in
   * iPhone Safari. The card gets data-scrim only after the new layers have been styled at rest, so they fade in.
   */
  const scrimRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [scrim, setScrim] = useState(false);
  const wantScrim = Boolean(title) && (active || hovered || focused);

  /* The handlers that show the Hover state add the layers; they go once it has faded out (180 ms). */
  useEffect(() => {
    if (wantScrim || !scrim) return;
    const timer = window.setTimeout(() => {
      delete cardRef.current?.dataset.scrim;
      setScrim(false);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [wantScrim, scrim]);

  useEffect(() => {
    const card = cardRef.current;
    const layer = scrimRef.current?.firstElementChild;
    if (!scrim || !card || !layer) return;
    void getComputedStyle(layer).opacity; // style the new layers at rest first, so the change below transitions
    card.dataset.scrim = "";
  }, [scrim]);

  const scrimEvents = title
    ? {
        onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => {
          if (event.pointerType === "touch") return; // a tap shows the Hover state through `active`
          setScrim(true);
          setHovered(true);
        },
        onPointerLeave: () => setHovered(false),
        onFocus: () => {
          setScrim(true);
          setFocused(true);
        },
        onBlur: () => setFocused(false),
      }
    : {};

  useEffect(() => {
    if (!active) return;
    const dismiss = (event: PointerEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) setActive(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [active]);

  /* A card with a title but no link is a toggle button: hover or keyboard focus shows the Hover state, and so does a tap. */
  const handleToggle = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setScrim(true);
    setActive((value) => !value);
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (title && !canHover && !active) {
      event.preventDefault();
      setScrim(true);
      setActive(true);
      return;
    }
    setActive(false);
    if (href?.startsWith("#") && scrollToAnchor(href)) event.preventDefault();
  };

  /*
   * At rest the card shows the tags that fit on the first row; tags that wrap onto later rows are marked
   * as extra and appear with the title. The block sits lower so the first row rests at the bottom.
   */
  useLayoutEffect(() => {
    const content = contentRef.current;
    const firstTag = firstTagRef.current;
    if (!title || !content) return;
    // A card with no tags has nothing to measure, but it still needs data-ready to turn its hover transitions on.
    if (!firstTag) {
      content.setAttribute("data-ready", "");
      return;
    }
    const measure = () => {
      const rowTop = firstTag.offsetTop;
      let extraIndex = 0;
      for (const tag of Array.from(firstTag.parentElement?.children ?? []) as HTMLElement[]) {
        if (tag.offsetTop > rowTop + 1) {
          extraIndex += 1;
          tag.dataset.extra = "";
          tag.style.setProperty("--tag-index", String(extraIndex));
        } else {
          delete tag.dataset.extra;
          tag.style.removeProperty("--tag-index");
        }
      }
      const shift = content.offsetHeight - (firstTag.offsetTop + firstTag.offsetHeight);
      content.style.setProperty("--rest-shift", `${shift}px`);
    };
    measure();
    // Transitions start only after the first measurement, so later-row tags do not fade out on load.
    const ready = requestAnimationFrame(() => content.setAttribute("data-ready", ""));
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => {
      cancelAnimationFrame(ready);
      observer.disconnect();
    };
  }, [title, tags]);

  const content = (
    <span className={styles.frame} data-empty={image ? undefined : ""}>
      {image ? (
        // Eager, at low priority: the cards sit in sideways-scrolling rails, where lazy images off to the side
        // start loading only once scrolled into view. iPhone Safari then showed empty cards mid-swipe and after
        // the loop's jump. The copies share the same few small files, so this costs no extra requests.
        <Image className={styles.image} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1079px) 240px, 270px" loading="eager" fetchPriority="low" />
      ) : null}
      {title ? (
        <span className={styles.scrim} aria-hidden="true" ref={scrimRef}>
          {scrim ? blurLayers.map((layer) => <span key={layer} className={styles.blur} />) : null}
          <span className={styles.shade} />
        </span>
      ) : null}
      {title || tags.length > 0 ? (
        <span className={styles.content} ref={contentRef}>
          {title ? <span className={styles.title}>{title}</span> : null}
          {tags.length > 0 ? (
            <span className={styles.tags}>
              {tags.map((tag, index) => (
                <span key={tag} ref={index === 0 ? firstTagRef : undefined}>
                  <Tag>{tag}</Tag>
                </span>
              ))}
            </span>
          ) : null}
        </span>
      ) : null}
      {title && linkLabel ? (
        <span className={styles.linkLabel} aria-hidden="true" data-muted={href ? undefined : ""}>
          {linkLabel}{href ? <> <span>→</span></> : null}
        </span>
      ) : null}
    </span>
  );

  const external = href ? /^https?:/.test(href) : false;
  const shared = { className: styles.card, style: shape, "data-has-title": title ? "" : undefined, "data-active": active ? "" : undefined, ...scrimEvents };
  return href ? (
    <a {...shared} ref={cardRef as Ref<HTMLAnchorElement>} href={href} draggable={false} onClick={handleClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{content}</a>
  ) : title ? (
    <button {...shared} ref={cardRef as Ref<HTMLButtonElement>} type="button" aria-pressed={active} onClick={handleToggle}>{content}</button>
  ) : (
    <div {...shared}>{content}</div>
  );
}
