import { ContactLines } from "../ContactLines";
import styles from "./PortfolioFooter.module.css";

/** Figma "Portfolio v4" homepage footer (node 8:1220): a rule, “Let’s talk”, then the contact lines. */
export function PortfolioFooter() {
  return (
    <footer className={styles.footer} aria-labelledby="footer-title">
      <div className={styles.inner}>
        <div className={styles.rule} aria-hidden="true" />
        <h2 className={styles.heading} id="footer-title">Let’s talk</h2>
        <ContactLines />
      </div>
    </footer>
  );
}
