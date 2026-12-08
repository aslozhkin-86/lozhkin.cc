import { PreviewRail } from "../PreviewRail";
import { ProjectPreviewCard } from "../ProjectPreviewCard";
import styles from "./SpeakingSection.module.css";

type SpeakingEvent = {
  key: string;
  /** The talk or what Alexander did there, on the first line. */
  title: string;
  /** Event, then place and year, on the second line. */
  details: string;
  image: { src: string; alt: string; width: number; height: number };
  link?: { href: string; label: string };
};

const photo = (name: string, alt: string, width = 600, height = 800) => ({ src: `/homepage/speaking/${name}.jpg`, alt, width, height });

/* Facts follow the owner's Career Evidence Bank in Notion and the Figma draft (node 8:601). */
const events: SpeakingEvent[] = [
  {
    key: "pasha-meetup",
    title: "How Designers Work with Executives",
    details: "Pasha Holding Design Meetup · Baku, 2024",
    image: photo("pasha-meetup", "Alexander speaking at the Pasha Holding design meetup"),
  },
  {
    key: "monodiza",
    title: "Co-organized the Conference and Recruited Speakers",
    details: "MonoDiza Design Conference · Novosibirsk, 2021",
    image: photo("monodiza", "MonoDiza organizers and speakers on the conference stage", 450, 600),
  },
  {
    key: "baku-design-academy",
    title: "How My Design Team Uses AI",
    details: "Design Talks at Baku Design Academy · Baku, 2025",
    image: photo("baku-design-academy", "Alexander speaking at Design Talks, Baku Design Academy"),
  },
  {
    key: "digitalheights",
    title: "Branding for Dummies: Rebranding the m10 Digital Wallet",
    details: "DigitalHeights · Baku, 2023",
    image: photo("digitalheights", "Alexander on stage at DigitalHeights next to a slide that reads “The dummy is me”"),
    link: { href: "https://www.youtube.com/live/O_4V_bdwSB8?t=3285", label: "Watch the talk" },
  },
  {
    key: "geekbrains",
    title: "Taught an Open Class for Design Students",
    details: "GeekBrains · Moscow, 2022",
    image: photo("geekbrains", "Alexander teaching an open class for GeekBrains"),
  },
];

/**
 * Figma "Portfolio v4" Speaking block (node 8:601): the heading, then a looping row of event cards
 * (`ProjectPreviewCard` in `PreviewRail`). Hover, keyboard focus or a tap shows the talk, then the event, place and year.
 */
export function SpeakingSection() {
  return (
    <section aria-labelledby="speaking-title" className={styles.section} id="speaking">
      <h2 className={styles.heading} id="speaking-title">Speaking</h2>
      {/* Five cards: five copies keep the loop going on screens up to about 3800 px wide. */}
      <PreviewRail className={styles.rail} label="Talks and events" copies={5}>
        {events.map(({ key, title, details, image, link }) => (
          <li key={key}>
            <ProjectPreviewCard
              image={image}
              title={<>{title}<br />{details}</>}
              href={link?.href}
              linkLabel={link?.label}
            />
          </li>
        ))}
      </PreviewRail>
    </section>
  );
}
