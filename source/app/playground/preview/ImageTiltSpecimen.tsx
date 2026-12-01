"use client";

import { useState } from "react";

import { HoverTiltIcon, HOVER_TILT_ICON_SETTINGS } from "@/components/HoverTiltIcon";
import styles from "./image-tilt.module.css";

const recommended = {
  angle: HOVER_TILT_ICON_SETTINGS.maximumTilt,
  perspective: HOVER_TILT_ICON_SETTINGS.perspective,
  duration: HOVER_TILT_ICON_SETTINGS.responseTime,
  growth: HOVER_TILT_ICON_SETTINGS.hoverGrowth,
  glare: HOVER_TILT_ICON_SETTINGS.glareSize,
  glareIntensity: HOVER_TILT_ICON_SETTINGS.glareIntensity,
} as const;

type RangeControlProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  defaultValue: number;
  onChange: (value: number) => void;
};

function RangeControl({ id, label, value, min, max, step, unit, defaultValue, onChange }: RangeControlProps) {
  const defaultPosition = `${(defaultValue - min) / (max - min) * 100}%`;
  const formatValue = (number: number) => unit === "°" || unit === "%" ? `${number}${unit}` : `${number} ${unit}`;

  return <div className={styles.control}>
    <div className={styles.controlHeading}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{formatValue(value)}</output>
    </div>
    <div className={styles.rangeRow}>
      <input id={id} type="range" min={min} max={max} step={step} value={value}
        aria-describedby={`${id}-recommended`} onChange={(event) => onChange(Number(event.target.value))} />
      <span className={styles.defaultMarker} style={{ left: defaultPosition }} aria-hidden="true" />
    </div>
    <button className={styles.recommendation} id={`${id}-recommended`} type="button" onClick={() => onChange(defaultValue)}>
      Recommended: {formatValue(defaultValue)} · Reset
    </button>
  </div>;
}

export function ImageTiltSpecimen() {
  const [angle, setAngle] = useState<number>(recommended.angle);
  const [perspective, setPerspective] = useState<number>(recommended.perspective);
  const [duration, setDuration] = useState<number>(recommended.duration);
  const [hoverGrowth, setHoverGrowth] = useState<number>(recommended.growth);
  const [glareSize, setGlareSize] = useState<number>(recommended.glare);
  const [glareIntensity, setGlareIntensity] = useState<number>(recommended.glareIntensity);
  return (
    <main className={styles.canvas}>
      <header className={styles.intro}>
        <span className={styles.eyebrow}>INTERACTIVE / SHARED COMPONENT</span>
        <h1>Light on its feet.</h1>
        <p>Move the pointer over the icon, or tap it on a touch screen, to try the shared interaction.</p>
      </header>

      <div className={styles.stage}>
        <HoverTiltIcon src="/homepage/highlights/vision-icon.png" label="Vision icon"
          settings={{ maximumTilt: angle, perspective, responseTime: duration, hoverGrowth, glareSize, glareIntensity }} />
      </div>

      <section className={styles.settings} aria-labelledby="tilt-settings-heading">
        <div className={styles.settingsHeader}>
          <h2 id="tilt-settings-heading">Animation settings</h2>
          <p>Changes apply immediately to desktop hover. On touch screens, tap the icon to wobble it.</p>
        </div>
        <div className={styles.controls}>
          <RangeControl id="tilt-angle" label="Maximum tilt" value={angle} min={0} max={30} step={1}
            unit="°" defaultValue={recommended.angle} onChange={setAngle} />
          <RangeControl id="tilt-perspective" label="Perspective" value={perspective} min={200} max={1200} step={50}
            unit="px" defaultValue={recommended.perspective} onChange={setPerspective} />
          <RangeControl id="tilt-duration" label="Response time" value={duration} min={0} max={800} step={20}
            unit="ms" defaultValue={recommended.duration} onChange={setDuration} />
          <RangeControl id="tilt-growth" label="Hover growth" value={hoverGrowth} min={0} max={80} step={2}
            unit="px" defaultValue={recommended.growth} onChange={setHoverGrowth} />
          <RangeControl id="tilt-glare" label="Glare size" value={glareSize} min={8} max={80} step={2}
            unit="px" defaultValue={recommended.glare} onChange={setGlareSize} />
          <RangeControl id="tilt-glare-intensity" label="Glare intensity" value={glareIntensity} min={0} max={100} step={5}
            unit="%" defaultValue={recommended.glareIntensity} onChange={setGlareIntensity} />
        </div>
      </section>
    </main>
  );
}
