import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/HomePage";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAKCUNA Healthcare | Pharmaceutical Manufacturing" },
      { name: "description", content: "SAKCUNA HEALTHCARE LIMITED — a pharmaceutical manufacturing company focused on pharmaceuticals, medicinal chemicals and botanical products in Thane, Maharashtra." },
      { property: "og:title", content: "SAKCUNA Healthcare | Pharmaceutical Manufacturing" },
      { property: "og:description", content: "Advancing healthcare through pharmaceutical innovation, scientific thinking and responsible manufacturing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <PublicShell><HomePage /></PublicShell>;
}
