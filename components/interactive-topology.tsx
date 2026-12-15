"use client";

import dynamic from "next/dynamic";

// Keep the exported scene in the HTML. Split its interactive code from the
// router bootstrap so the browser can paint between the two tasks.
export const InteractiveTopology = dynamic(
  () => import("./topology-hero").then((module) => module.TopologyHero),
);
