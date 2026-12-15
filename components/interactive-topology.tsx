"use client";

import dynamic from "next/dynamic";

// Deep links need both chunks. Start them in parallel without waiting for the
// diagram to hydrate. The panel hook handles errors when opening the window.
if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("panel")) {
  void import("./portfolio-panel-content").catch(() => undefined);
}

// Keep the exported scene in the HTML. Split its interactive code from the
// router bootstrap so the browser can paint between the two tasks.
export const InteractiveTopology = dynamic(
  () => import("./topology-hero").then((module) => module.TopologyHero),
);
