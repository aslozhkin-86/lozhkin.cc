import type { ReactNode } from "react";

import styles from "./CaseHeader.module.css";

export type CaseHeaderProps = {
  title: ReactNode;
  titleId: string;
  /** One or two description columns. A single column sits in the right-hand slot on desktop. */
  columns: readonly ReactNode[];
  link?: { href: string; label: string };
};

/**
 * Figma "Portfolio v4" case info block (nodes 1:463 desktop, 1:1197 mobile):
 * title and optional text link on the left, description columns on the right.
 * Below 1080 px it stacks as title, description, link.
 */
export function CaseHeader({ title, titleId, columns, link }: CaseHeaderProps) {
  return (
    <div className={styles.header}>
      <h2 className={styles.title} id={titleId}>{title}</h2>
      <div className={styles.columns}>
        {columns.map((column, index) => <div className={styles.column} key={index}>{column}</div>)}
      </div>
      {link ? (
        <a className={styles.link} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>
      ) : null}
    </div>
  );
}
