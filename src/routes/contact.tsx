import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "../components/PublicPages";
import { PublicShell } from "../components/PublicShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SAKCUNA Healthcare | Thane, Maharashtra" },
      { name: "description", content: "Contact SAKCUNA HEALTHCARE LIMITED in Thane, Maharashtra for pharmaceutical manufacturing and business enquiries." },
      { property: "og:title", content: "Contact SAKCUNA Healthcare | Thane, Maharashtra" },
      { property: "og:description", content: "Connect with SAKCUNA Healthcare about pharmaceutical manufacturing, product development and business partnerships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return <PublicShell><ContactPage /></PublicShell>;
}
