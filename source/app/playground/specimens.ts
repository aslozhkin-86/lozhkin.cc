export const specimens = [
  {
    id: "actions",
    group: "Elements",
    name: "Buttons & actions",
    description: "The new project action, published Read pills, an unavailable state, and the shared close control.",
    source: "components/ProjectAction/ProjectAction.tsx + components/ProjectStoryCard/ProjectStoryCard.module.css + components/PageCloseLink/",
  },
  {
    id: "select-pill",
    group: "Elements",
    name: "Select pill",
    description: "Selected and unselected states of the shared pill. Hover, focus, or click either option to inspect its behavior.",
    source: "components/SelectPill/SelectPill.tsx",
  },
  {
    id: "links",
    group: "Elements",
    name: "Text links",
    description: "Homepage project, case title, and footer text links with their live hover and focus styles.",
    source: "components/ProjectList/ProjectList.module.css + components/PortfolioFooter/",
  },
  {
    id: "store-proof",
    group: "Elements",
    name: "Store recognition",
    description: "The shared proof row as static homepage content and as linked ratings in the m10 hero.",
    source: "components/StoreProof/StoreProof.tsx",
  },
  {
    id: "info-page",
    group: "Navigation",
    name: "Information page",
    description: "The shared reading shell used by Work, About, Speaking, and Contact.",
    source: "components/InfoPage/InfoPage.tsx",
  },
  {
    id: "before-after",
    group: "Interactive",
    name: "Before / after",
    description: "Drag the divider or use the arrow keys to compare two visual states.",
    source: "components/BeforeAfter/BeforeAfter.tsx",
  },
  {
    id: "image-tilt",
    group: "Interactive",
    name: "3D image tilt",
    description: "The live shared icon with tunable desktop tilt. Hover with a pointer, tap on mobile, or use the keyboard.",
    source: "components/HoverTiltIcon/HoverTiltIcon.tsx",
  },
  {
    id: "product-cloud",
    group: "Interactive",
    name: "Product cloud motion",
    description: "Tune the live Birmarket product cloud's left-to-right scroll travel and size-based parallax depth.",
    source: "components/BirmarketFeature/ProductCloud.tsx",
  },
  {
    id: "whiteboard",
    group: "Homepage",
    name: "Homepage hero",
    description: "The live hero: follow the pointer, then pause over the years caption or near the bottom for the desktop speech bubbles. On a phone, open the full view to enable motion.",
    source: "components/WhiteboardHeader/WhiteboardHeader.tsx + components/WhiteboardHeader/GazePortrait.tsx",
  },
  {
    id: "superpowers",
    group: "Homepage",
    name: "Superpowers",
    description: "The four live homepage icons using the shared 3D tilt and tap animation.",
    source: "components/HomepageHighlights/HomepageHighlights.tsx + components/HoverTiltIcon/HoverTiltIcon.tsx",
  },
  {
    id: "companies",
    group: "Homepage",
    name: "Company history",
    description: "Movable company marks and their hover or tap details.",
    source: "components/CompanyHistory/CompanyHistory.tsx",
  },
  {
    id: "featured",
    group: "Homepage",
    name: "Featured projects",
    description: "Five project introductions with shared 3D pins, the audit action, store proof, Birmarket product cloud, media panels, purchase-journey marquee, and replayable delivery animation.",
    source: "components/ProjectList/ProjectList.tsx",
  },
  {
    id: "speaking",
    group: "Homepage",
    name: "Speaking cards",
    description: "The conference card stack and its reveal and drag behavior.",
    source: "components/SpeakingSection/SpeakingSection.tsx",
  },
  {
    id: "footer",
    group: "Homepage",
    name: "Contact footer",
    description: "Display heading, contact links, focus, and hover treatments.",
    source: "components/PortfolioFooter/PortfolioFooter.tsx",
  },
  {
    id: "hero",
    group: "Project pages",
    name: "Project hero",
    description: "The image hero and the shared close control used by case pages.",
    source: "components/ProjectHero/ProjectHero.tsx",
  },
  {
    id: "story-linked",
    group: "Project pages",
    name: "Case card · linked",
    description: "A published article with working title, image, and Read links.",
    source: "components/ProjectStoryCard/ProjectStoryCard.tsx",
  },
  {
    id: "story-soon",
    group: "Project pages",
    name: "Case card · soon",
    description: "The same component with an unavailable case and disabled label.",
    source: "components/ProjectStoryCard/ProjectStoryCard.tsx",
  },
  {
    id: "earlier-project",
    group: "Project pages",
    name: "Case card · earlier work",
    description: "The shared ProjectStoryCard with no case link or Read action, using an earlier project's original artwork.",
    source: "components/ProjectStoryCard/ProjectStoryCard.tsx",
  },
] as const;

export type SpecimenId = (typeof specimens)[number]["id"];

export function isSpecimenId(value: string | null): value is SpecimenId {
  return specimens.some((specimen) => specimen.id === value);
}
