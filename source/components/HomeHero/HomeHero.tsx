import { ProjectPreviewCard, type ProjectPreviewCardProps } from "../ProjectPreviewCard";
import { GazePortrait } from "../WhiteboardHeader/GazePortrait";
import styles from "./HomeHero.module.css";

const photo = (index: number, width: number, height: number) => ({
  src: `/homepage/previews/preview-${index}.jpg`,
  alt: "",
  width,
  height,
});

/*
 * One card per featured project, in the order of the project list, each scrolling to its section.
 * The last two cards only show the owner's photos until they get projects of their own.
 */
const previews: (ProjectPreviewCardProps & { key: string })[] = [
  { key: "audit", title: "Birmarket: from audit to action", tags: ["Marketplace", "B2C"], href: "#birmarket-audit", image: photo(1, 300, 400) },
  { key: "vision", title: "Rethinking Birmarket for 2027", tags: ["Marketplace", "Concept"], href: "#birmarket-2027", image: photo(2, 600, 843) },
  { key: "brand", title: "Brand refresh for Birmarket", tags: ["Marketplace", "Brand"], href: "#birmarket", image: photo(3, 600, 721) },
  { key: "m10", title: "Digital wallet m10", tags: ["Fintech", "B2C"], href: "#m10", image: photo(4, 600, 686) },
  { key: "yandex", title: "Yandex Market", tags: ["Marketplace", "B2C"], href: "#yandex-market", image: photo(5, 600, 792) },
  { key: "photo-6", image: photo(6, 600, 764) },
  { key: "photo-7", image: photo(7, 600, 766) },
];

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
      <ul className={styles.previews} aria-label="Featured projects at a glance">
        {previews.map(({ key, ...card }) => (
          <li key={key} aria-hidden={card.href ? undefined : true}>
            <ProjectPreviewCard {...card} />
          </li>
        ))}
      </ul>
    </header>
  );
}
