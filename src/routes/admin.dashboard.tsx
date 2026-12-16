import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboardPage } from "../components/AdminPages";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | SAKCUNA Healthcare" },
      { name: "description", content: "Manage SAKCUNA Healthcare website content and local enquiries." },
      { property: "og:title", content: "Admin Dashboard | SAKCUNA Healthcare" },
      { property: "og:description", content: "SAKCUNA Healthcare local content management dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  return <AdminDashboardPage />;
}
