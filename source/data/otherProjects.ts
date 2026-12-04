/*
 * Earlier projects for the homepage Other projects block. The title names the project; the text says who it was for.
 * Facts follow the owner's Career Projects and Career Evidence Bank in Notion.
 */
export const otherProjects = [
  {
    id: "dolfin-portfolio",
    title: "Wealth management platform",
    text: "For Dolfin Group, a fintech company in London and Amsterdam: a white-label platform for the UK market that brings portfolio management, CRM, compliance, e-signatures and MiFID II reporting together",
    image: "/projects/other/dolfin-portfolio.png",
    alt: "Dolfin portfolio management interface on a laptop and phone",
    width: 1112,
    height: 692,
  },
  {
    id: "dolfin-crm",
    title: "CRM for financial advisers",
    text: "For Dolfin Group’s financial advisers in the UK: client onboarding, investment accounts, transactions and annual reporting in one place",
    image: "/projects/other/dolfin-crm.png",
    alt: "Dolfin adviser CRM showing a client account and transactions",
    width: 1192,
    height: 690,
  },
  {
    id: "bright-view",
    title: "HPC cluster manager",
    text: "For Bright Computing: the web version of Bright Cluster Manager, a complex desktop product for deploying and managing high-performance computing clusters, redesigned and tested with users",
    image: "/projects/other/bright-view.png",
    alt: "Bright View web interface for managing cluster nodes",
    width: 1192,
    height: 628,
  },
  {
    id: "bright-view-data",
    title: "Cluster monitoring dashboards",
    text: "For the teams that run Bright Computing clusters: configurable dashboards for exploring cluster performance and keeping key metrics in view",
    image: "/projects/other/bright-view-data.png",
    alt: "Bright View monitoring dashboard with performance charts",
    width: 1192,
    height: 688,
  },
  {
    id: "yandex-maps",
    title: "Crowdsourced map editor",
    text: "For Yandex Maps and its community of mapmakers, from volunteers to professionals: tools for editing roads, places and other map data",
    image: "/projects/other/yandex-maps.png",
    alt: "Yandex Maps community editor with road editing tools",
    width: 1192,
    height: 688,
  },
  {
    id: "dota",
    title: "Live stats for Dota 2 streams",
    text: "For Kouch TV and viewers of official Dota 2 tournaments on Twitch: an interactive overlay that brings live match stats and team comparisons into the stream",
    image: "/projects/other/dota.png",
    alt: "Dota 2 Twitch extension showing team gold and player statistics",
    width: 1112,
    height: 834,
  },
] as const;
