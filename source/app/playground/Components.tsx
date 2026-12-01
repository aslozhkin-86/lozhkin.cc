"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { specimens, type SpecimenId } from "./specimens";
import styles from "./playground.module.css";

const viewports = [
  { label: "Desktop", width: 1120 },
  { label: "Tablet", width: 800 },
  { label: "Mobile", width: 390 },
] as const;

function subscribeToViewport(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function isNarrowViewport() {
  return window.matchMedia("(max-width: 760px)").matches;
}

export function Components() {
  const [selected, setSelected] = useState<SpecimenId>("actions");
  const [chosenViewport, setChosenViewport] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  const [frameWidth, setFrameWidth] = useState(0);
  const frameScroll = useRef<HTMLDivElement>(null);
  const narrowViewport = useSyncExternalStore(subscribeToViewport, isNarrowViewport, () => false);
  const viewport = viewports[chosenViewport ?? (narrowViewport ? 2 : 0)];
  const specimen = specimens.find((item) => item.id === selected)!;
  const previewUrl = `/playground/preview?specimen=${selected}`;
  const frameScale = frameWidth > 0 ? Math.min(1, frameWidth / viewport.width) : 1;

  useEffect(() => {
    const target = frameScroll.current;
    if (!target) return;
    const observer = new ResizeObserver(([entry]) => setFrameWidth(entry.contentRect.width));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className={styles.intro}>
        <div className={styles.topline}><span>LOZHKIN.CC / PLAYGROUND</span><span>LOCAL WORKSPACE</span></div>
        <span className={styles.pageIndex}>02 / COMPONENTS</span>
        <h1>Pieces you can<br /><em>interact with.</em></h1>
        <p>Inspect controls, links, and larger compositions made from the production site. Change the viewport to see the real responsive behavior.</p>
        <a className={styles.jumpLink} href="#catalog">Explore components <span aria-hidden="true">↘</span></a>
      </header>

      <section className={styles.section} id="catalog" aria-labelledby="components-title">
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>02 / COMPONENTS</span><h2 id="components-title">Component catalog</h2></div>
          <p>Element specimens show the site’s existing styles and assets. Composed specimens render the actual React components.</p>
        </div>

        <div className={styles.workbench}>
          <div className={styles.catalog} aria-label="Component catalog">
            {["Elements", "Navigation", "Interactive", "Homepage", "Project pages"].map((group) => (
              <div className={styles.catalogGroup} key={group}>
                <h3>{group}</h3>
                {specimens.filter((item) => item.group === group).map((item) => (
                  <button type="button" className={styles.specimenButton} data-selected={selected === item.id}
                    aria-pressed={selected === item.id} key={item.id} onClick={() => { setSelected(item.id); setRevision(0); }}>
                    <span>{item.name}</span><span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className={styles.viewer}>
            <div className={styles.viewerHeader}>
              <div><span className={styles.eyebrow}>{specimen.group.toUpperCase()} / {specimen.group === "Elements" ? "SITE STYLE" : "LIVE COMPONENT"}</span><h3>{specimen.name}</h3><p>{specimen.description}</p></div>
              <a href={previewUrl} target="_blank" rel="noreferrer" aria-label={`Open ${specimen.name} in a new tab`}>Open full view ↗</a>
            </div>
            <div className={styles.toolbar}>
              <div className={styles.viewportOptions} role="group" aria-label="Preview viewport width">
                {viewports.map((option, index) => <button type="button" key={option.label} data-selected={viewport.label === option.label}
                  aria-pressed={viewport.label === option.label} onClick={() => setChosenViewport(index)}>{option.label}</button>)}
              </div>
              <button type="button" className={styles.resetButton} onClick={() => setRevision((value) => value + 1)}>Reset preview ↻</button>
            </div>
            <div className={styles.frameScroll} ref={frameScroll}>
              <div className={styles.frameSlot} style={{ width: viewport.width * frameScale, height: 681 * frameScale }}>
                <div className={styles.frameShell} style={{ width: viewport.width, transform: `scale(${frameScale})` }}>
                  <div className={styles.frameTop}><span /><span /><span /><small>{viewport.width} PX</small></div>
                  <iframe key={`${selected}-${revision}`} title={`${specimen.name} preview at ${viewport.width} pixels`}
                    src={previewUrl} width={viewport.width} height={650} />
                </div>
              </div>
            </div>
            <div className={styles.viewerFooter}><span>PRODUCTION SOURCE</span><code>source/{specimen.source}</code></div>
          </div>
        </div>
      </section>
    </>
  );
}
