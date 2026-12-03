import { ProjectPreviewCard } from "../ProjectPreviewCard";
import { GazePortrait } from "../WhiteboardHeader/GazePortrait";
import styles from "./HomeHero.module.css";

/* Placeholder slots until the owner supplies the project previews. */
const previewSlots = Array.from({ length: 8 }, (_, index) => index);

/** Figma "Portfolio v4" header (nodes 1:444 and 1:451 desktop, 1:1178 and 1:1190 mobile). */
export function HomeHero() {
  return (
    <header className={styles.hero} aria-label="Introduction">
      <div className={styles.profile}>
        <GazePortrait className={styles.portrait} reactions={false} />
        <h1 className={styles.title}>Hi! I am Alex,<br />product design lead</h1>
        <div className={styles.experience} aria-label="Experience">
          <p>15 years in design</p>
          <p>6 years leading teams</p>
        </div>
      </div>
      <div className={styles.previews} aria-hidden="true">
        {previewSlots.map((slot) => <ProjectPreviewCard key={slot} />)}
      </div>
    </header>
  );
}
