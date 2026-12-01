"use client";

import { useState } from "react";

import homeStyles from "@/app/page.module.css";
import { SelectPill } from "@/components/SelectPill";
import styles from "./preview.module.css";

export function SelectPillSpecimen() {
  const [selected, setSelected] = useState<"new" | "old">("new");

  return <div className={`${homeStyles.home} ${styles.elementCanvas}`}>
    <header className={styles.elementIntro}>
      <span>ELEMENTS / SELECT PILL</span>
      <h1>One control,<br />two states.</h1>
      <p>Move the pointer over each pill, use Tab to inspect focus, or click to switch the selected state.</p>
    </header>
    <div className={styles.elementGrid}>
      <section className={`${styles.elementCard} ${styles.selectPillCard}`}>
        <span className={styles.elementLabel}>INTERACTIVE / SELECTED AND UNSELECTED</span>
        <div className={styles.selectPillStack} role="group" aria-label="Select pill states">
          <SelectPill label="New" selected={selected === "new"} onClick={() => setSelected("new")} />
          <SelectPill label="Old" selected={selected === "old"} onClick={() => setSelected("old")} />
        </div>
        <p>The active pill has a solid border; the other uses a translucent border.</p>
        <code>SelectPill / selected + unselected + hover</code>
      </section>
    </div>
  </div>;
}
