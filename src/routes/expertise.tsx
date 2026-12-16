import { createFileRoute } from "@tanstack/react-router";
import { ExpertisePage } from "../components/PublicPages";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: "Our Expertise | SAKCUNA Healthcare" },
      { name: "description", content: "Explore our approach to pharmaceutical products, medicinal chemicals, botanical products, manufacturing, development and quality." },
      { property: "og:title", content: "Our Expertise | SAKCUNA Healthcare" },
      { property: "og:description", content: "Connected expertise across pharmaceutical products, medicinal chemistry, botanicals and quality-focused processes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Expertise,
});

function Expertise() {
  return <PublicShell><ExpertisePage /></PublicShell>;
}
