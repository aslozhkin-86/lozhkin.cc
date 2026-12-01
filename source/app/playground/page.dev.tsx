import type { Metadata } from "next";

import { Playground } from "./Playground";

export const metadata: Metadata = {
  title: "Site playground — Alexander Lozhkin",
  description: "A local catalog of the portfolio's live styles and components.",
  robots: { index: false, follow: false },
};

export default function PlaygroundPage() {
  return <Playground page="foundations" />;
}
