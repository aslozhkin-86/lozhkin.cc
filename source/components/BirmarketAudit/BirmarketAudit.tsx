import Image from "next/image";
import { CaseHeader } from "../CaseHeader";
import { birmarketCaseMedia } from "../../data/featuredProjectMedia";

import styles from "./BirmarketAudit.module.css";

const caseHref = "/projects/birmarket/breaking-the-inertia";

export function BirmarketAudit() {
  return (
    <section className={styles.section} id="birmarket-audit" aria-labelledby="birmarket-audit-title">
      <CaseHeader
        title="Birmarket design audit"
        titleId="birmarket-audit-title"
        columns={["I led an audit of Birmarket’s purchase journey. We used the findings to shift the roadmap toward reducing returns and undelivered orders."]}
        link={{ href: caseHref, label: "Read the case" }}
      />
      {/* The teaser opens the case too; keyboard and screen reader users get the same link once, from “Read the case”.
          It shows the case page's artwork, filling the block from its centre. */}
      <a className={styles.media} href={caseHref} tabIndex={-1} aria-hidden="true">
        <Image
          src={birmarketCaseMedia.src}
          width={birmarketCaseMedia.width}
          height={birmarketCaseMedia.height}
          alt={birmarketCaseMedia.alt}
          sizes="(max-width: 1079px) calc(100vw - 48px), 1160px"
        />
      </a>
    </section>
  );
}
