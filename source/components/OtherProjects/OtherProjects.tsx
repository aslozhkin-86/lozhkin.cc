import Image from "next/image";

import { otherProjects } from "@/data/otherProjects";
import styles from "./OtherProjects.module.css";

/**
 * Figma "Portfolio v4" Other projects block (nodes 8:598 and 8:830): the heading, then one row per project with
 * the title and text on the left and the artwork in a 32 px media card on the right. The cards are not links.
 */
export function OtherProjects() {
  return (
    <section className={styles.section} id="other-projects" aria-labelledby="other-projects-title">
      <h2 className={styles.heading} id="other-projects-title">Other projects</h2>
      <div className={styles.list}>
        {otherProjects.map((project) => (
          <article className={styles.project} id={project.id} key={project.id}>
            <div className={styles.info}>
              <h3 className={styles.title}>{project.title}</h3>
              <div>
                <p className={styles.text}>{project.text}</p>
                <p className={styles.meta}>{project.meta}</p>
              </div>
            </div>
            {/* Screenshots sit whole on a light panel; the Dota overlay fills its card. */}
            <div className={styles.media} data-fit={project.id === "dota" ? "cover" : "contain"}>
              <Image
                src={project.image}
                alt={project.alt}
                width={project.width}
                height={project.height}
                sizes="(max-width: 1079px) calc(100vw - 32px), 771px"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
