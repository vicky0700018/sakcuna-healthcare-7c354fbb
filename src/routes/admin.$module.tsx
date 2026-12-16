import { createFileRoute, notFound } from "@tanstack/react-router";
import { AdminModulePage } from "../components/AdminPages";
import { moduleKeys, type ModuleKey } from "../content";

function isModuleKey(value: string): value is ModuleKey {
  return (moduleKeys as readonly string[]).includes(value);
}

export const Route = createFileRoute("/admin/$module")({
  beforeLoad: ({ params }) => {
    if (!isModuleKey(params.module)) throw notFound();
  },
  head: ({ params }) => ({
    meta: [
      { title: `${params.module} | SAKCUNA Admin` },
      { name: "description", content: "Manage local SAKCUNA Healthcare website content." },
      { property: "og:title", content: "SAKCUNA Healthcare Content Management" },
      { property: "og:description", content: "Manage local SAKCUNA Healthcare website content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminModule,
});

function AdminModule() {
  const { module } = Route.useParams();
  if (!isModuleKey(module)) throw notFound();
  return <AdminModulePage module={module} />;
}
