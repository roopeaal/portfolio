"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { projects } from "@/content/projects";

export type PortfolioPanel = "home" | "about" | "projects" | "contact" | null;
type AboutSection = "summary" | "stack" | "awards";
const VALID_PROJECTS = new Set(projects.map((project) => project.slug));
const PANEL_CHANGE = "portfolio:change";

function parsePanel(value: string | null): PortfolioPanel {
  if (value === "linkedin") return "home";
  return value === "home" || value === "about" || value === "projects" || value === "contact" ? value : null;
}

function readSearch() {
  return window.location.search;
}

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener(PANEL_CHANGE, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(PANEL_CHANGE, update);
  };
}

// A panel is a view of the same static document. Push on first open only.
// Native history writes are synchronous and do not dispatch popstate.
function navigate(panel: PortfolioPanel, { slug, section }: { slug?: string; section?: AboutSection } = {}) {
  const url = new URL(window.location.href);
  const params = url.searchParams;
  const wasOpen = parsePanel(params.get("panel"));
  if (panel) params.set("panel", panel);
  else params.delete("panel");
  if (panel === "projects" && slug && VALID_PROJECTS.has(slug)) params.set("project", slug);
  else params.delete("project");
  if (panel === "about" && section && section !== "summary") params.set("section", section);
  else params.delete("section");

  if (url.href === window.location.href) return;
  if (panel && !wasOpen) window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(PANEL_CHANGE));
}

export function usePortfolioPanelState() {
  const search = useSyncExternalStore(subscribe, readSearch, () => "");
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const panel = parsePanel(params.get("panel"));
  const slug = params.get("project");
  const project = panel === "projects" && slug && VALID_PROJECTS.has(slug) ? slug : null;
  const section = params.get("section");
  const aboutSection: AboutSection = panel === "about" && (section === "stack" || section === "awards") ? section : "summary";

  return {
    panel,
    project,
    aboutSection,
    openPanel: useCallback((next: Exclude<PortfolioPanel, null>) => navigate(next), []),
    openAboutSection: useCallback((section: AboutSection) => navigate("about", { section }), []),
    openProject: useCallback((slug: string) => navigate("projects", { slug }), []),
    showProjectOverview: useCallback(() => navigate("projects"), []),
    closePanel: useCallback(() => navigate(null), []),
  };
}
