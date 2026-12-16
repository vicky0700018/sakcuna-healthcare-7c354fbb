import { createFileRoute } from "@tanstack/react-router";
import { ManufacturingPage } from "../components/PublicPages";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/manufacturing-quality")({
  head: () => ({
    meta: [
      { title: "Manufacturing & Quality | SAKCUNA Healthcare" },
      { name: "description", content: "Discover SAKCUNA Healthcare's manufacturing workflow, material management, quality control and safety philosophy." },
      { property: "og:title", content: "Manufacturing & Quality | SAKCUNA Healthcare" },
      { property: "og:description", content: "A connected manufacturing and quality philosophy, from raw material review to documentation and disposition." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ManufacturingQuality,
});

function ManufacturingQuality() {
  return <PublicShell><ManufacturingPage /></PublicShell>;
}
