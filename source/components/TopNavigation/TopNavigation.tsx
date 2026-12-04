import styles from "./TopNavigation.module.css";

/**
 * Figma "Portfolio v4" top navigation (nodes 1:398 desktop, 4:1301 mobile).
 * Desktop shows Contact and LinkedIn; below 1080 px only Contact stays, since the Contact page links to LinkedIn too.
 */
export function TopNavigation() {
  return (
    <div className={styles.bar}>
      <nav className={styles.navigation} aria-label="Main navigation">
        <ul className={styles.links}>
          <li><a href="/contact">Contact</a></li>
          <li className={styles.desktopOnly}>
            <a href="https://www.linkedin.com/in/alexanderlozhkin/" target="_blank" rel="noreferrer">LinkedIn</a>
          </li>
        </ul>
      </nav>
      <p className={styles.location}>
        <span className={styles.place}>Georgia</span> <span className={styles.timezone}>GMT +4</span>
      </p>
    </div>
  );
}
