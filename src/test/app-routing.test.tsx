import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const pages = [
  ["/", "/"],
  ["/about", "/about"],
  ["/expertise", "/expertise"],
  ["/manufacturing-quality", "/manufacturing-quality"],
  ["/leadership", "/leadership"],
  ["/contact", "/contact"],
  ["/admin", "/admin"],
  ["/admin/dashboard", "/admin/dashboard"],
  ["/admin/company", "/admin/$module"],
] as const;

describe("App routing", () => {
  it.each(pages)("matches %s to its own page", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.routeId).toBe(routeId);
  });
});
