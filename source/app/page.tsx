import { CompanyHistory } from "@/components/CompanyHistory";
import { OtherProjects } from "@/components/OtherProjects";
import { PortfolioFooter } from "@/components/PortfolioFooter";
import { ProjectList } from "@/components/ProjectList";
import { SpeakingSection } from "@/components/SpeakingSection";
import { HomeHero } from "@/components/HomeHero";
import { TopNavigation } from "@/components/TopNavigation";
import { HomepageHighlights } from "@/components/HomepageHighlights/HomepageHighlights";
import { DotParallax } from "./DotParallax";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home} data-portfolio-home>
      <DotParallax />
      <TopNavigation />
      <main>
        <HomeHero />
        <ProjectList />
        <HomepageHighlights showScope={false} />
        <CompanyHistory />
        <SpeakingSection />
        <OtherProjects />
      </main>
      <PortfolioFooter />
    </div>
  );
}
