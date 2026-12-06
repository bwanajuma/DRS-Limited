import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/about", "/about"],
    ["/about/team", "/about/team"],
    ["/about/values", "/about/values"],
    ["/about/approach", "/about/approach"],
    ["/projects", "/projects"],
    ["/testimonials", "/testimonials"],
    ["/blog", "/blog"],
    ["/blog/community-led-climate-resilience", "/blog/$slug"],
    ["/services/climate-change-resilience", "/services/$slug"],
    ["/contact", "/contact"],
  ])("matches %s to its route", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });

  it("does not keep a standalone team route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/team").at(-1)?.routeId).not.toBe("/team");
  });
});
