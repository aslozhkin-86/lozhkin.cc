import type { Metadata } from "next";

import { ContactLines } from "@/components/ContactLines";
import { PageSheet } from "@/components/PageSheet/PageSheet";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact — Alexander Lozhkin",
  description: "Contact Alexander Lozhkin about product design leadership, projects, or speaking.",
  alternates: { canonical: "/contact" },
};

/** Figma "Portfolio v4" contacts popup (node 6:359: desktop 6:83, mobile 6:222), as its own page. */
export default function ContactPage() {
  return (
    <PageSheet barTitle="Contacts" closeHref="/">
      <h1 className={styles.heading}>Contact</h1>
      <ContactLines className={styles.list} />
    </PageSheet>
  );
}
