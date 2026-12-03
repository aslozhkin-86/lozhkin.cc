import type { ReactNode } from "react";

import styles from "./Tag.module.css";

/** Figma "Portfolio v4" tag (node 1:322): a white pill with Caption text. */
export function Tag({ children }: { children: ReactNode }) {
  return <span className={styles.tag}>{children}</span>;
}
