import { HoverTiltIcon } from "@/components/HoverTiltIcon";

import styles from "./HomepageHighlights.module.css";

const strengths = [
  {
    title: "Creating a shared vision",
    description: "Turning user needs and business goals into a product direction teams can work toward",
    icon: "/homepage/highlights/vision-icon.png",
  },
  {
    title: "Scaling quality",
    description: "Establishing common principles and design systems that help teams create a cohesive product",
    icon: "/homepage/highlights/scaling-icon.png",
  },
  {
    title: "Proving the value of design",
    description: "Research and experiments improve not only the user experience but also measurable product outcomes",
    icon: "/homepage/highlights/prove-icon.png",
  },
  {
    title: "Building strong teams",
    description: "Identifying and developing people, building processes, and helping the business grow",
    icon: "/homepage/highlights/team-icon.png",
  },
] as const;

/** Figma "Portfolio v4" node 8:561: the heading in the left half, the four strengths in the right half. */
export function HomepageHighlights() {
  return (
    <section className={styles.superpowers} aria-labelledby="superpowers-title">
      <div className={styles.strengthsInner}>
        <h2 className={styles.superpowersHeading} id="superpowers-title">Superpowers</h2>
        <div className={styles.strengthsGrid}>
          {strengths.map((strength) => (
            <div className={styles.strength} key={strength.title}>
              <HoverTiltIcon src={strength.icon} label={strength.title} />
              <div className={styles.strengthCopy}>
                <h3 className={styles.strengthTitle}>{strength.title}</h3>
                <p className={styles.strengthDescription}>{strength.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
