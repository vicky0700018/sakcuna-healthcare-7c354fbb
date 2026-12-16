import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "../components/PublicPages";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SAKCUNA Healthcare | Company & Vision" },
      { name: "description", content: "Learn about SAKCUNA HEALTHCARE LIMITED, our incorporation, vision, mission and commitment to responsible healthcare manufacturing." },
      { property: "og:title", content: "About SAKCUNA Healthcare | Company & Vision" },
      { property: "og:description", content: "Discover the company, corporate values and founding vision behind SAKCUNA Healthcare." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return <PublicShell><AboutPage /></PublicShell>;
}
