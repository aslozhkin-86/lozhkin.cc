import type { Metadata } from "next";

import { PreviewCanvas } from "./PreviewCanvas";

export const metadata: Metadata = {
  title: "Component preview — Alexander Lozhkin",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return <PreviewCanvas />;
}
