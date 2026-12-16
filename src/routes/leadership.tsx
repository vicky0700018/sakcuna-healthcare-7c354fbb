import { createFileRoute } from "@tanstack/react-router";
import { LeadershipPage } from "../components/PublicPages";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership | SAKCUNA Healthcare" },
      { name: "description", content: "Meet Anubhav Dubey, Director and Founder of SAKCUNA HEALTHCARE LIMITED, and discover the company's founding vision." },
      { property: "og:title", content: "Leadership | SAKCUNA Healthcare" },
      { property: "og:description", content: "Meet the leadership guiding SAKCUNA Healthcare’s founding direction and commitment to responsible growth." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Leadership,
});

function Leadership() {
  return <PublicShell><LeadershipPage /></PublicShell>;
}
