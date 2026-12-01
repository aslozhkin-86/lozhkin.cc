"use client";

import { useState, useSyncExternalStore } from "react";

import { ProductCloud, PRODUCT_CLOUD_DEFAULT_MOTION } from "@/components/BirmarketFeature/ProductCloud";
import styles from "./product-cloud.module.css";

type Setting = keyof typeof PRODUCT_CLOUD_DEFAULT_MOTION;
type MotionValues = Record<Setting, number>;

const controls: { key: Setting; label: string; min: number; max: number; step: number; unit: string }[] = [
  { key: "travel", label: "Left-to-right travel", min: 0, max: 600, step: 10, unit: "px" },
  { key: "depthSpread", label: "Depth (size-based speed)", min: 0, max: 1, step: 0.05, unit: "×" },
];

const defaults: MotionValues = { ...PRODUCT_CLOUD_DEFAULT_MOTION };
const mobileQuery = "(max-width: 620px)";
const subscribeToViewport = (onChange: () => void) => {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getMobileSnapshot = () => window.matchMedia(mobileQuery).matches;
const getServerSnapshot = () => false;

export function ProductCloudSpecimen() {
  const [settings, setSettings] = useState<MotionValues>(defaults);
  const isMobile = useSyncExternalStore(subscribeToViewport, getMobileSnapshot, getServerSnapshot);
  const [openOverride, setOpenOverride] = useState<boolean | null>(null);
  const open = openOverride ?? !isMobile;
  const set = (key: Setting, value: number) => setSettings((current) => ({ ...current, [key]: value }));

  return <main className={styles.canvas}>
    <header className={styles.intro}>
      <span className={styles.eyebrow}>INTERACTIVE / BIRMARKET</span>
      <h1>Product cloud motion.</h1>
      <p>Scroll the page: every image drifts left to right, and larger, nearer images move faster than smaller, farther ones. Changes apply immediately.</p>
    </header>

    <div className={styles.stage}>
      <ProductCloud {...settings} />
    </div>

    <aside className={`${styles.settings} ${open ? styles.settingsOpen : styles.settingsClosed}`} aria-labelledby="cloud-motion-settings">
      <div className={styles.settingsHeader}>
        <h2 id="cloud-motion-settings">Motion settings</h2>
        <button type="button" className={styles.toggle} aria-expanded={open} aria-controls="cloud-motion-controls" onClick={() => setOpenOverride(!open)}>{open ? "Hide controls" : "Show controls"}</button>
      </div>
      <div id="cloud-motion-controls" className={styles.settingsBody} hidden={!open}>
        <p>Scroll to preview the parallax. Reduced motion keeps the images still.</p>
        <div className={styles.controls}>
          {controls.map(({ key, label, min, max, step, unit }) => {
            const id = `cloud-${key}`;
            const value = settings[key];
            const shown = `${value}${unit === "px" ? " px" : unit}`;
            return <div className={styles.control} key={key}>
              <div className={styles.controlHeading}><label htmlFor={id}>{label}</label><output htmlFor={id}>{shown}</output></div>
              <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(event) => set(key, Number(event.target.value))} />
            </div>;
          })}
        </div>
        <button type="button" className={styles.reset} onClick={() => setSettings({ ...defaults })}>Reset all</button>
      </div>
    </aside>
  </main>;
}
