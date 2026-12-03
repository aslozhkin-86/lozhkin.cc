import Image from "next/image";
import { CaseHeader } from "../CaseHeader";

import styles from "./BirmarketAudit.module.css";

export function BirmarketAudit() {
  return (
    <section className={styles.section} id="birmarket-audit" aria-labelledby="birmarket-audit-title">
      <CaseHeader
        title="Birmarket: from audit to action"
        titleId="birmarket-audit-title"
        columns={["We audited the main shopping journeys to see where people got stuck. Then we rebuilt the product roadmap, putting the problems most likely to affect unit economics first."]}
        link={{ href: "/projects/birmarket/breaking-the-inertia", label: "Read the case" }}
      />
      <div className={styles.media}>
        <Image
          src="/homepage/birmarket/audit-teaser.png"
          width={1740}
          height={1085}
          alt="Birmarket design audit workspace, research team, and shopping journey sketches"
          sizes="(max-width: 1079px) calc(100vw - 48px), 1160px"
        />
      </div>
    </section>
  );
}
