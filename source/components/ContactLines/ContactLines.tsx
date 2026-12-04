import styles from "./ContactLines.module.css";

/* The label is the link; the handle beside it is plain text to select and copy (desktop only). */
const contacts = [
  { label: "E-mail", href: "mailto:a.s.lozhkin@gmail.com", separator: ":", handle: "a.s.lozhkin@gmail.com" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/alexanderlozhkin/", separator: "/", handle: "alexanderlozhkin" },
  { label: "Telegram", href: "https://t.me/Leshey", separator: "/", handle: "leshey" },
] as const;

/**
 * The three v4 contact lines in display type (Figma "Portfolio v4": the /contact sheet 6:83 and the homepage
 * footer 8:1220). Callers place the list with `className`.
 */
export function ContactLines({ className }: { className?: string }) {
  return (
    <ul className={[styles.list, className].filter(Boolean).join(" ")}>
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
  );
}
