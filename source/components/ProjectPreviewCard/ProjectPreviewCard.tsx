import Image from "next/image";

import { Tag } from "../Tag";
import styles from "./ProjectPreviewCard.module.css";

export type ProjectPreviewCardProps = {
  /** Cover image. Without it the card shows the placeholder fill. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown over the blurred image on hover (Figma state=Hover). */
  title?: string;
  tags?: readonly string[];
  /** Project anchor or page. Without it the card is not interactive. */
  href?: string;
};

/* Progressive blur: seven stacked layers, each blurring a band of the card a little more toward the bottom. */
const blurLayers = [1, 2, 3, 4, 5, 6, 7];

/** Figma "Portfolio v4" card preview (node 1:363): Default and Hover states. */
export function ProjectPreviewCard({ image, title, tags = [], href }: ProjectPreviewCardProps) {
  const content = (
    <>
      {image ? (
        <Image className={styles.image} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1079px) 200px, 300px" />
      ) : null}
      {title ? (
        <span className={styles.scrim} aria-hidden="true">
          {blurLayers.map((layer) => <span key={layer} />)}
        </span>
      ) : null}
      {title || tags.length > 0 ? (
        <span className={styles.content}>
          {title ? <span className={styles.title}>{title}</span> : null}
          {tags.length > 0 ? (
            <span className={styles.tags}>
              {tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  );

  return href ? (
    <a className={styles.card} href={href} data-has-title={title ? "" : undefined}>{content}</a>
  ) : (
    <div className={styles.card} data-has-title={title ? "" : undefined}>{content}</div>
  );
}
