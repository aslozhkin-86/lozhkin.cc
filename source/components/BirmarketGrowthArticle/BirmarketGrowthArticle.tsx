import Image from "next/image";
import { CaseBigImage, CaseParagraph, CaseSmallImage, CaseTextImageBlock } from "../CaseArticleBlocks/CaseArticleBlocks";
import { CaseSheet } from "../CaseSheet/CaseSheet";
import { birmarketCaseMedia } from "../../data/featuredProjectMedia";

import styles from "./BirmarketGrowthArticle.module.css";

/* Keep the title aligned with the homepage teaser (BirmarketAudit). */
export const birmarketGrowthTitle = "Birmarket design audit";

const asset = (name: string) => `/projects/birmarket/inertia/${name}.png`;

const images = {
  timeline: { src: asset("discovery-timeline"), alt: "Discovery, workshop, planning, and development timeline", width: 1200, height: 446 },
  audit: { src: asset("experience-audit"), alt: "Audit of Birmarket’s mobile shopping journey and field research", width: 2464, height: 1446 },
  sprint: { src: asset("design-sprint"), alt: "Shared design sprint workspace and product team", width: 2464, height: 1446 },
  research: { src: asset("prototype-research"), alt: "Proposed marketplace screens and user research", width: 2464, height: 1360 },
  matrix: { src: asset("impact-effort-matrix"), alt: "Impact–Effort Matrix comparing value and implementation effort", width: 1200, height: 800 },
  rollout: { src: asset("staged-rollout"), alt: "Five stages of the Birmarket homepage redesign", width: 2320, height: 1229 },
  visualDirection: { src: asset("visual-direction"), alt: "New purple Birmarket app design on two phones", width: 2320, height: 1504 },
  comparison: { src: asset("competitor-comparison"), alt: "Birmarket’s updated interface beside competing marketplace apps", width: 1200, height: 826 },
  brandTransition: { src: asset("brand-transition"), alt: "Birmarket icon changing from pink through a gradient to purple", width: 1200, height: 440 },
};

/* Figma 6:6748: the business goal callout beside the product overview (a custom block, built as drawn). */
function BirmarketStatusBlock() {
  return (
    <div className={styles.statusBlock} data-case-block="feature">
      <div className={styles.goalCard}>
        <p className={styles.goalTitle}>Business goal</p>
        <p className={styles.goalText}>Improve unit economics.</p>
      </div>
      <div className={styles.statusCard}>
        <p className={styles.statusSubtitle}>No updates for years<br />Outdated design and experience</p>
        <Image src={asset("original-experience")} alt="Original Birmarket desktop and mobile shopping experience" width={1140} height={660} sizes="(max-width: 1079px) calc(100vw - 32px), 760px" />
      </div>
    </div>
  );
}

export function BirmarketGrowthArticle() {
  return (
    <CaseSheet title={birmarketGrowthTitle} closeHref="/#birmarket-audit" readingTime="6 minutes to read" artwork={birmarketCaseMedia}>
      <CaseParagraph variant="lead">
        <p>I led an audit of Birmarket’s purchase journey to find ways to improve unit economics. The findings changed what went into the roadmap. After four changes went live, the team reported a 7% relative drop in customer-initiated cancellations and uncollected orders combined.</p>
      </CaseParagraph>
      <CaseParagraph>
        <h3 id="context">Context</h3>
        <p>Birmarket’s sales were growing, but its unit economics didn’t hold up: every additional sale was projected to deepen the marketplace’s losses. The new leadership team started by looking at where the business was losing the most money.</p>
      </CaseParagraph>

      <BirmarketStatusBlock />

      <CaseParagraph>
        <h3 id="my-role">My role</h3>
        <p>As Head of Design, I led the audit of the purchase journey from two sides: what shoppers experienced and how warehouse teams handled their orders. I worked with the team to turn what we found into changes we could test.</p>
      </CaseParagraph>

      <CaseTextImageBlock>
        <CaseParagraph>
          <h3 id="timing">Timing</h3>
          <p>We agreed with leadership on two months of discovery so we could bring recommendations into Q2 planning.</p>
        </CaseParagraph>
        <CaseSmallImage image={images.timeline} />
      </CaseTextImageBlock>

      <CaseParagraph>
        <h3 id="understand-the-problem">Understand the problem</h3>
        <p>We reviewed the purchase journey on mobile and desktop. We compared product analytics with support requests, app reviews, social media complaints and earlier research, then interviewed product teams. We also visited warehouses and pickup points with the research team to see how orders were handled after checkout.</p>
        <p>The research pointed us towards two priorities: reducing returns and reducing the number of orders that never reached the customer.</p>
      </CaseParagraph>
      <CaseBigImage image={images.audit} />

      <CaseParagraph>
        <h3 id="find-opportunities">Find opportunities</h3>
        <p>I brought the design team and a product manager together for a two-week design sprint. We used the audit to identify what we could change at each step of the journey and which metrics those changes might affect. We prototyped the most promising ideas and got quick feedback from shoppers and customer support colleagues as we went.</p>
      </CaseParagraph>
      <CaseBigImage image={images.sprint} />

      <CaseParagraph>
        <h3 id="test-the-ideas">Test the ideas</h3>
        <p>We tested the prototype with 12 participants to see where the proposed flows made sense and what we’d missed in the audit. We revised the prototype, then ran a quantitative study that received 600 responses. We brought those findings into planning alongside the audit and interviews.</p>
      </CaseParagraph>
      <CaseBigImage image={images.research} />

      <CaseTextImageBlock>
        <CaseParagraph>
          <h3 id="make-trade-offs">Make trade-offs</h3>
          <p>We ran a workshop to compare the value of each idea with the effort it would take to build. Four ideas came out on top:</p>
          <ul>
            <li>Show delivery dates in search results.</li>
            <li>Show delivery dates and seller ratings when comparing offers.</li>
            <li>Preselect an offer on the product page.</li>
            <li>Make payment options clearer.</li>
          </ul>
        </CaseParagraph>
        <CaseSmallImage image={images.matrix} />
        <CaseParagraph>
          <h4 id="plan-the-next-steps">Plan the next steps</h4>
          <p>We turned the audit findings into an app concept so product teams and leadership could see how the proposed changes would work together. We used it to agree on what to ship first and what to roll out later.</p>
        </CaseParagraph>
      </CaseTextImageBlock>
      <CaseBigImage image={images.rollout} />

      <CaseParagraph>
        <h3 id="my-contribution">Visual direction</h3>
        <p>Refreshing the visual style was one of the goals of the concept. I led the UI work with Marketing, and we tested the new visuals in the same prototypes as the purchase-flow changes. For example, with the redesigned catalogue icons, participants took about 20% less time to find a category.</p>
      </CaseParagraph>
      <CaseBigImage image={images.visualDirection} />

      <CaseTextImageBlock>
        <CaseParagraph>
          <p>We tested whether shoppers still recognised Birmarket with the new colour and icon. We also compared the design with other marketplace apps to see how it stood out.</p>
        </CaseParagraph>
        <CaseSmallImage image={images.comparison} />
      </CaseTextImageBlock>

      <CaseTextImageBlock>
        <CaseParagraph>
          <p>To make the change gradual, we planned to keep pink in a transitional gradient before moving fully to purple.</p>
        </CaseParagraph>
        <CaseSmallImage image={images.brandTransition} />
      </CaseTextImageBlock>

      <CaseParagraph>
        <h3 id="what-shipped">What shipped</h3>
        <ul>
          <li><strong>Delivery dates in search results.</strong> Shoppers could see when an item would arrive before adding it to the cart. Previously, the date first appeared in the cart.</li>
          <li><strong>Delivery dates and seller ratings in offer comparison.</strong> Shoppers had more to go on than price.</li>
          <li><strong>A default offer on the product page.</strong> Tapping Buy added the recommended offer to the cart without requiring a separate seller choice.</li>
          <li><strong>A redesigned payment selection screen.</strong> We made the options clearer after shoppers reported selecting the wrong payment method.</li>
        </ul>
      </CaseParagraph>

      <CaseParagraph>
        <h3 id="measured-results">What changed after launch</h3>
        <p>The team reported <strong>7% fewer customer-initiated cancellations and uncollected orders combined</strong> after all four changes went live.</p>
        <p>By change, showing delivery dates in search was associated with <strong>+3% in add-to-cart</strong>. The default offer was associated with <strong>+7% in add-to-cart and +2% in purchase conversion</strong>. All figures are relative changes.</p>
      </CaseParagraph>
    </CaseSheet>
  );
}
