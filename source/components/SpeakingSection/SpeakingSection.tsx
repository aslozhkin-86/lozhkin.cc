import { PreviewRail } from "../PreviewRail";
import { ProjectPreviewCard } from "../ProjectPreviewCard";
import styles from "./SpeakingSection.module.css";

type SpeakingEvent = {
  key: string;
  /** Event name, then what Alexander did there, then the place and year on their own line. */
  event: string;
  role: string;
  place: string;
  image: { src: string; alt: string; width: number; height: number };
  link?: { href: string; label: string };
};

const photo = (name: string, alt: string, width = 600, height = 800) => ({ src: `/homepage/speaking/${name}.jpg`, alt, width, height });

/* Facts follow the owner's Career Evidence Bank in Notion and the Figma draft (node 8:601). */
const events: SpeakingEvent[] = [
  {
    key: "pasha-meetup",
    event: "Pasha Holding design meetup",
    role: "Spoke about how designers work with C-level executives",
    place: "Baku, 2024",
    image: photo("pasha-meetup", "Alexander speaking at the Pasha Holding design meetup"),
  },
  {
    key: "monodiza",
    event: "MonoDiza design conference",
    role: "Co-organized the conference and found its speakers",
    place: "Novosibirsk, 2021",
    image: photo("monodiza", "MonoDiza organizers and speakers on the conference stage", 450, 600),
  },
  {
    key: "baku-design-academy",
    event: "Design Talks at Baku Design Academy",
    role: "Spoke about how my team uses AI at work",
    place: "Baku, 2025",
    image: photo("baku-design-academy", "Alexander speaking at Design Talks, Baku Design Academy"),
  },
  {
    key: "digitalheights",
    event: "DigitalHeights IT conference",
    role: "Spoke about rebranding a digital wallet in “Branding for Dummies”",
    place: "Baku, 2023",
    image: photo("digitalheights", "Alexander on stage at DigitalHeights next to a slide that reads “The dummy is me”"),
    link: { href: "https://www.youtube.com/live/O_4V_bdwSB8?si=ZYEeleple7Oya2kz&t=3285", label: "Watch" },
  },
  {
    key: "geekbrains",
    event: "GeekBrains",
    role: "Taught an open class for a cohort of design students",
    place: "Moscow, 2022",
    image: photo("geekbrains", "Alexander teaching an open class for GeekBrains"),
  },
];

/**
 * Figma "Portfolio v4" Speaking block (node 8:601): the heading, then a looping row of event cards
 * (`ProjectPreviewCard` in `PreviewRail`). Hover, keyboard focus or a tap shows what happened at each event.
 */
export function SpeakingSection() {
  return (
    <section aria-labelledby="speaking-title" className={styles.section} id="speaking">
      <h2 className={styles.heading} id="speaking-title">Speaking</h2>
      {/* Five cards: five copies keep the loop going on screens up to about 3800 px wide. */}
      <PreviewRail className={styles.rail} label="Talks and events" copies={5}>
        {events.map(({ key, event, role, place, image, link }) => (
          <li key={key}>
            <ProjectPreviewCard
              image={image}
              title={<>{event}. {role}<br />{place}</>}
              href={link?.href}
              linkLabel={link?.label}
            />
          </li>
        ))}
      </PreviewRail>
    </section>
  );
}
