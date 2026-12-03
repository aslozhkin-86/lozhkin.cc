import type { Metadata } from "next";

import { PageSheet } from "@/components/PageSheet/PageSheet";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact — Alexander Lozhkin",
  description: "Contact Alexander Lozhkin about product design leadership, projects, or speaking.",
  alternates: { canonical: "/contact" },
};

/* The label is the link; the handle beside it is plain text to select and copy (desktop only). */
const contacts = [
  { label: "E-mail", href: "mailto:a.s.lozhkin@gmail.com", separator: ":", handle: "a.s.lozhkin@gmail.com" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/alexanderlozhkin/", separator: "/", handle: "alexanderlozhkin" },
  { label: "Telegram", href: "https://t.me/Leshey", separator: "/", handle: "leshey" },
] as const;

/** Figma "Portfolio v4" contacts popup (node 6:359: desktop 6:83, mobile 6:222), as its own page. */
export default function ContactPage() {
  return (
    <PageSheet barTitle="Contacts" closeHref="/">
      <h1 className={styles.heading}>Contact</h1>
      <ul className={styles.list}>
        {contacts.map((contact) => {
          const external = !contact.href.startsWith("mailto:");
          return (
            <li className={styles.line} key={contact.label}>
              <a className={styles.link} href={contact.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{contact.label}</a>
              <span className={styles.handle}><span className={styles.separator} aria-hidden="true">{contact.separator}</span>{contact.handle}</span>
            </li>
          );
        })}
      </ul>
    </PageSheet>
  );
}
