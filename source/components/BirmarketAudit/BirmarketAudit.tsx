import Image from "next/image";
import { CaseHeader } from "../CaseHeader";

import styles from "./BirmarketAudit.module.css";

const caseHref = "/projects/birmarket/breaking-the-inertia";

export function BirmarketAudit() {
  return (
    <section className={styles.section} id="birmarket-audit" aria-labelledby="birmarket-audit-title">
      <CaseHeader
        title="Birmarket design audit"
        titleId="birmarket-audit-title"
        columns={["We audited the main shopping journeys to see where people got stuck. Then we rebuilt the product roadmap, putting the problems most likely to affect unit economics first"]}
        link={{ href: caseHref, label: "Read the case" }}
      />
      {/* The teaser opens the case too; keyboard and screen reader users get the same link once, from “Read the case”. */}
      <a className={styles.media} href={caseHref} tabIndex={-1} aria-hidden="true">
        <Image
          src="/homepage/birmarket/audit-teaser.png"
          width={1740}
          height={978}
          alt="Birmarket design audit workspace, research team, and shopping journey sketches"
          sizes="(max-width: 1079px) calc(100vw - 48px), 1160px"
        />
      </a>
    </section>
  );
}
