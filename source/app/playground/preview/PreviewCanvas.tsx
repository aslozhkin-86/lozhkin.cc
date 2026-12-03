"use client";

import { useSyncExternalStore } from "react";

import { CompanyHistory } from "@/components/CompanyHistory";
import { BeforeAfter } from "@/components/BeforeAfter";
import { InfoPage } from "@/components/InfoPage/InfoPage";
import { HomepageHighlights } from "@/components/HomepageHighlights/HomepageHighlights";
import { PortfolioFooter } from "@/components/PortfolioFooter";
import { ProjectHero } from "@/components/ProjectHero/ProjectHero";
import { ProjectList } from "@/components/ProjectList";
import { ProjectStoryCard } from "@/components/ProjectStoryCard/ProjectStoryCard";
import { SpeakingSection } from "@/components/SpeakingSection";
import { StoreProof } from "@/components/StoreProof/StoreProof";
import { HomeHero } from "@/components/HomeHero";
import { TopNavigation } from "@/components/TopNavigation";
import { otherProjects } from "@/data/otherProjects";
import { DotParallax } from "../../DotParallax";
import homeStyles from "../../page.module.css";
import { isSpecimenId, type SpecimenId } from "../specimens";
import { ElementSpecimens } from "./ElementSpecimens";
import { ImageTiltSpecimen } from "./ImageTiltSpecimen";
import { ProductCloudSpecimen } from "./ProductCloudSpecimen";
import { SelectPillSpecimen } from "./SelectPillSpecimen";
import styles from "./preview.module.css";

type HomeSpecimenId = Extract<SpecimenId, "home-hero" | "top-navigation" | "superpowers" | "companies" | "featured" | "speaking" | "footer">;

function isHomeSpecimen(specimen: SpecimenId): specimen is HomeSpecimenId {
  return specimen === "home-hero" || specimen === "top-navigation" || specimen === "superpowers" || specimen === "companies" || specimen === "featured" || specimen === "speaking" || specimen === "footer";
}

function HomeSpecimen({ specimen }: { specimen: HomeSpecimenId }) {
  const component = {
    "home-hero": <HomeHero />,
    "top-navigation": null,
    superpowers: <HomepageHighlights showScope={false} />,
    companies: <CompanyHistory />,
    featured: <ProjectList />,
    speaking: <SpeakingSection />,
    footer: <PortfolioFooter />,
  }[specimen];

  return (
    <div className={homeStyles.home} data-portfolio-home>
      <DotParallax />
      {specimen === "home-hero" || specimen === "top-navigation" ? <TopNavigation /> : null}
      <main>{component}</main>
    </div>
  );
}

function ProjectSpecimen({ specimen }: { specimen: SpecimenId }) {
  if (specimen === "hero") {
    return <div className={styles.projectCanvas}><ProjectHero title="m10 digital wallet" image="/projects/m10/hero-project.jpg"
      imageAlt="m10 digital wallet app on a phone against a dark green gradient" returnHref="/#m10"
      returnLabel="Back to m10" /></div>;
  }

  if (specimen === "story-linked") {
    return <div className={styles.projectCanvas}><div className={styles.storyWrap}>
      <ProjectStoryCard id="playground-linked" category="Product strategy" title="How design sped up company transformation"
        description="A focused discovery and design sprint that helped the team align on a staged marketplace redesign."
        image="/projects/birmarket/inertia/research-visual.jpg" alt="Three Birmarket marketplace screens on phones"
        imageWidth={2880} imageHeight={1920} href="/projects/birmarket/breaking-the-inertia" fadeTitleOnHover />
    </div></div>;
  }

  if (specimen === "story-soon") {
    return <div className={styles.projectCanvas}><div className={styles.storyWrap}>
      <ProjectStoryCard id="playground-soon" category="Product vision" title="Marketplace Vision 2027"
        description="A shared direction for buyer, seller, and logistics experiences."
        image="/homepage/birmarket/vision-2027/hero-poster.jpg" alt="Birmarket Vision 2027 mobile marketplace concept"
        imageWidth={1280} imageHeight={720} disabledLabel="soon" />
    </div></div>;
  }

  const earlierProject = otherProjects[0];
  return <div className={styles.projectCanvas}><div className={styles.storyWrap}>
    <ProjectStoryCard id="playground-earlier" title={earlierProject.company} description={earlierProject.text}
      image={earlierProject.image} alt={earlierProject.alt} imageWidth={earlierProject.width}
      imageHeight={earlierProject.height} showRead={false} preserveImage />
  </div></div>;
}

function subscribeToLocation() {
  return () => {};
}

function getRequestedSpecimen(): SpecimenId {
  const requested = new URLSearchParams(window.location.search).get("specimen");
  return isSpecimenId(requested) ? requested : "home-hero";
}

export function PreviewCanvas() {
  const specimen = useSyncExternalStore(subscribeToLocation, getRequestedSpecimen, () => null);

  if (!specimen) return <div className={styles.loading} aria-label="Loading component preview" />;

  if (specimen === "actions" || specimen === "links" || specimen === "v4-elements") {
    return <ElementSpecimens specimen={specimen} />;
  }

  if (specimen === "select-pill") {
    return <SelectPillSpecimen />;
  }

  if (specimen === "info-page") {
    return <InfoPage title="About">
      <p>Alexander Lozhkin is a Product Design Lead based in Batumi, Georgia.</p>
      <section>
        <h2>Explore</h2>
        <p><a href="/work">Selected work</a> · <a href="/contact">Contact</a></p>
      </section>
    </InfoPage>;
  }

  if (specimen === "before-after") {
    return <div className={homeStyles.home} data-portfolio-home>
      <DotParallax />
      <main className={styles.comparisonCanvas}><BeforeAfter /></main>
    </div>;
  }

  if (specimen === "image-tilt") {
    return <ImageTiltSpecimen />;
  }

  if (specimen === "product-cloud") {
    return <ProductCloudSpecimen />;
  }

  if (specimen === "store-proof") {
    return <div className={styles.projectCanvas}><div className={styles.storeProofWrap}>
      <section><h1>Homepage proof</h1><StoreProof ariaLabel="m10 homepage store recognition and ratings" variant="homepage"
        awardSrc="/projects/m10/app-store-award.svg" awardWidth={131}
        rank={{ value: "#1", text: "Reached #1 in Finance on both stores in Azerbaijan" }}
        ratings={[{ value: "4.9", store: "App Store" }, { value: "4.6", store: "Google Play" }]} /></section>
      <section><h1>Project hero proof</h1><StoreProof ariaLabel="m10 project store recognition and ratings" variant="hero"
        awardSrc="/projects/m10/app-store-award.svg" awardWidth={131}
        rank={{ value: "#1", text: "Fintech Appstore & Google Play" }}
        ratings={[{ value: "4.9", store: "App Store", href: "https://apps.apple.com/az/app/m10-digital-wallet/id1642308007?platform=iphone&see-all=reviews" },
          { value: "4.6", store: "Google Play", href: "https://play.google.com/store/apps/details?id=com.m10" }]} /></section>
    </div></div>;
  }

  return isHomeSpecimen(specimen)
    ? <HomeSpecimen specimen={specimen} />
    : <ProjectSpecimen specimen={specimen} />;
}
