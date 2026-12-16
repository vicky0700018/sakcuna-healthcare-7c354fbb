import { createFileRoute } from "@tanstack/react-router";
import { AdminLoginPage } from "../components/AdminPages";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Login | SAKCUNA Healthcare" },
      { name: "description", content: "Sign in to the SAKCUNA Healthcare frontend content management demonstration." },
      { property: "og:title", content: "Admin Login | SAKCUNA Healthcare" },
      { property: "og:description", content: "SAKCUNA Healthcare local content management demonstration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  return <AdminLoginPage />;
}
