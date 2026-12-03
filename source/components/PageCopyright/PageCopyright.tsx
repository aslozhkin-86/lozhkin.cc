import styles from "./PageCopyright.module.css";

export function PageCopyright({ className }: { className?: string }) {
  return <p className={[styles.copyright, className].filter(Boolean).join(" ")}>© Alexander Lozhkin</p>;
}
