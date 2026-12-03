"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

import { smoothClipPath } from "../SmoothCorners/smoothCorners";
import { Tag } from "../Tag";
import styles from "./ProjectPreviewCard.module.css";

export type ProjectPreviewCardProps = {
  /** Cover image. Without it the card shows the placeholder fill. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown over the blurred image on hover (Figma state=Hover). */
  title?: string;
  /** With a title, only the first tag shows until hover; the rest appear with the title. */
  tags?: readonly string[];
  /** Project anchor or page. Without it the card is not interactive. */
  href?: string;
};

/* Figma sizes with 24 px corners at 60% smoothing: 300 × 400, and 200 × 267 below 1080 px. */
const shape = {
  "--card-clip": smoothClipPath(300, 400, 24),
  "--card-clip-compact": smoothClipPath(200, 267, 24),
} as CSSProperties;

/* Progressive blur (Figma: 0 at the top, 60 at the bottom): seven layers, each sharpest in its own band. */
const blurLayers = [1, 2, 3, 4, 5, 6, 7];

/** Figma "Portfolio v4" card preview (node 1:363): Default and Hover states. */
export function ProjectPreviewCard({ image, title, tags = [], href }: ProjectPreviewCardProps) {
  const contentRef = useRef<HTMLSpanElement>(null);
  const firstTagRef = useRef<HTMLSpanElement>(null);

  /* In the default state the block sits lower, so the first tag rests at the bottom; on hover it rises into place. */
  useLayoutEffect(() => {
    const content = contentRef.current;
    const firstTag = firstTagRef.current;
    if (!title || !content || !firstTag) return;
    const measure = () => {
      const shift = content.offsetHeight - (firstTag.offsetTop + firstTag.offsetHeight);
      content.style.setProperty("--rest-shift", `${shift}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [title, tags]);

  const content = (
    <span className={styles.frame} data-empty={image ? undefined : ""}>
      {image ? (
        <Image className={styles.image} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1079px) 200px, 300px" />
      ) : null}
      {title ? (
        <span className={styles.scrim} aria-hidden="true">
          {blurLayers.map((layer) => <span key={layer} className={styles.blur} />)}
          <span className={styles.shade} />
        </span>
      ) : null}
      {title || tags.length > 0 ? (
        <span className={styles.content} ref={contentRef}>
          {title ? <span className={styles.title}>{title}</span> : null}
          {tags.length > 0 ? (
            <span className={styles.tags}>
              {tags.map((tag, index) => (
                <span
                  key={tag}
                  ref={index === 0 ? firstTagRef : undefined}
                  className={index === 0 ? undefined : styles.extraTag}
                  style={index === 0 ? undefined : ({ "--tag-index": index } as CSSProperties)}
                >
                  <Tag>{tag}</Tag>
                </span>
              ))}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );

  const shared = { className: styles.card, style: shape, "data-has-title": title ? "" : undefined };
  return href ? <a {...shared} href={href}>{content}</a> : <div {...shared}>{content}</div>;
}
