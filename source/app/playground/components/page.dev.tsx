import type { Metadata } from "next";

import { Playground } from "../Playground";

export const metadata: Metadata = {
  title: "Components — site playground",
  description: "A local catalog of the portfolio's live controls, assets, and composed components.",
  robots: { index: false, follow: false },
};

export default function ComponentsPage() {
  return <Playground page="components" />;
}
