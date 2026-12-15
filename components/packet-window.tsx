"use client";

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useId, useRef, type KeyboardEvent, type ReactNode, useCallback, useState } from "react";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import type { PanelSidebarItem } from "@/components/portfolio-panel-content";

type PacketPanelType = "home" | "about" | "projects" | "contact";

interface PacketWindowProps {
  open: boolean;
  onClose: () => void;
  title: string;
  type: PacketPanelType;
  children: ReactNode;
  sidebarTitle?: string;
  sidebarItems?: PanelSidebarItem[];
  browserUrl?: string;
  browserLink?: string;
  onSelectPanel?: (panel: PacketPanelType) => void;
}

const PANEL_NAV_ITEMS: Array<{ panel: PacketPanelType; label: string; href: string }> = [
  { panel: "about", label: "About Me", href: "?panel=about" },
  { panel: "projects", label: "Projects", href: "?panel=projects" },
  { panel: "home", label: "LinkedIn", href: "?panel=home" },
  { panel: "contact", label: "Contact Me", href: "?panel=contact" },
];

const FOCUSABLE_SELECTOR = [
  "a[href]:not([tabindex='-1'])",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function ProjectNavigation({ activeId, children }: { activeId?: string; children: ReactNode }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  useHorizontalScroll(rowRef);

  const updateEdges = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setAtStart(row.scrollLeft <= 1);
    setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
  }, []);

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const revealSelection = () => {
      const current = row.querySelector<HTMLElement>('[aria-current="true"]');
      if (!current || !row.clientWidth) return;
      const left = current.offsetLeft;
      const right = left + current.offsetWidth;
      if (left < row.scrollLeft) row.scrollLeft = left;
      else if (right > row.scrollLeft + row.clientWidth) row.scrollLeft = right - row.clientWidth;
      updateEdges();
    };
    revealSelection();
    const observer = new ResizeObserver(revealSelection);
    observer.observe(row);
    return () => observer.disconnect();
  }, [activeId, updateEdges]);

  const scrollButton = (direction: -1 | 1) => (
    <button
      type="button"
      aria-label={direction < 0 ? "Scroll projects left" : "Scroll projects right"}
      disabled={direction < 0 ? atStart : atEnd}
      className="grid w-7 shrink-0 cursor-pointer place-items-center rounded-[4px] border border-[#c8c8c8] bg-[#f7f7f7] text-[#374151] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#4b74ff] disabled:cursor-default disabled:opacity-40 sm:w-8"
      onClick={() => {
        const row = rowRef.current;
        if (!row) return;
        // Start the next page with the first partly hidden project so that
        // even long titles are readable without fine-tuning the scroll.
        const items = Array.from(row.children) as HTMLElement[];
        const next = direction > 0
          ? items.find(item => item.offsetLeft + item.offsetWidth > row.scrollLeft + row.clientWidth + 1)
          : items.reverse().find(item => item.offsetLeft < row.scrollLeft - 1);
        if (!next) return;
        row.scrollTo({
          left: direction > 0 ? next.offsetLeft : next.offsetLeft + next.offsetWidth - row.clientWidth,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }}
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={direction < 0 ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
      </svg>
    </button>
  );

  return (
    <nav aria-label="Project navigation" className="window-menu mb-2 flex min-w-0 shrink-0 gap-1 border border-[#cacaca] bg-[#efefef] p-1 lg:hidden">
      {scrollButton(-1)}
      <div
        ref={rowRef}
        onScroll={updateEdges}
        style={{
          maskImage: `linear-gradient(to right, transparent, black ${atStart ? "0px" : "9px"}, black calc(100% - ${atEnd ? "0px" : "9px"}), transparent)`,
        }}
        className="relative flex min-w-0 flex-1 gap-1 overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:focus-visible:ring-inset max-[360px]:[&>*]:px-1.5 max-[360px]:[&>*]:text-[11px]!"
      >
        {children}
      </div>
      {scrollButton(1)}
    </nav>
  );
}

export function PacketWindow({
  open,
  onClose,
  title,
  type,
  children,
  sidebarTitle = "GLOBAL",
  sidebarItems = [],
  browserUrl,
  browserLink,
  onSelectPanel,
}: PacketWindowProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const sync = () => setIsMobileViewport(query.matches);

    sync();
    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, []);

  // The tab that was just activated becomes plain text, so move focus into the new view.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const target = dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? dialog;
    target.focus({ preventScroll: true });
  }, [open, type]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleHardClose();
      return;
    }

    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (element) => element.tabIndex >= 0 && element.getClientRects().length > 0 && !element.closest('[inert], [aria-hidden="true"]'),
    );

    if (focusable.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeElement = document.activeElement;

    if (!event.shiftKey && activeElement === last) {
      event.preventDefault();
      first.focus();
    }

    if (event.shiftKey && activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  };

  const useFastWindowMotion = prefersReducedMotion || isMobileViewport;
  const overlayTransition = useFastWindowMotion ? { duration: 0 } : { duration: 0.18 };
  const windowTransition = useFastWindowMotion ? { duration: 0.04 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const };
  const windowInitial = useFastWindowMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 18 };
  const windowExit = useFastWindowMotion ? { opacity: 0, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 18 };
  const showMobileSidebar = sidebarItems.length > 1;
  const browserDisplayUrl = browserUrl ?? "identity.local/roope-aaltonen";
  const compactBrowserDisplayUrl = browserDisplayUrl.replace(/^https?:\/\/(www\.)?/, "");

  const handleHardClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const renderSidebarItem = (item: PanelSidebarItem, variant: "mobile" | "desktop") => {
    const itemClassName =
      variant === "mobile"
        ? `inline-flex shrink-0 items-center whitespace-nowrap rounded-[4px] border px-2.5 py-2 text-[12px]! font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4b74ff] ${
            item.active
              ? "border-[#c8c8c8] bg-white text-[#374151]"
              : "border-[#d9d9d9] bg-[#f7f7f7] text-[#505d70] hover:bg-white hover:text-[#374151]"
          }`
        : `flex w-full items-center border-b border-[#dfdfdf] px-3 py-1.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4b74ff] ${
            item.active
              ? "bg-[#f7f7f7] text-[#374151]"
              : "text-[#505d70] hover:bg-[#f8f8f8] hover:text-[#374151]"
          }`;

    if (item.onSelect) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={item.onSelect}
          className={itemClassName}
          aria-current={item.active ? "true" : undefined}
        >
          {item.label}
        </button>
      );
    }

    return (
      <a
        key={item.id}
        href={item.href ?? "#"}
        className={itemClassName}
        aria-current={item.active ? "true" : undefined}
      >
        {item.label}
      </a>
    );
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayTransition}
            className="window-backdrop fixed inset-0 z-[500] bg-black/18 backdrop-blur-[1px] max-sm:backdrop-blur-none"
            onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleHardClose(); }}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            initial={windowInitial}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={windowExit}
            transition={windowTransition}
            className="fixed inset-x-2 top-2 z-[510] mx-auto h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] overflow-hidden rounded-[10px] bg-[#efefef] shadow-[0_26px_90px_rgba(15,23,42,0.26)] focus:outline-none sm:inset-x-[1.2vw] sm:top-[1.2vh] sm:h-[calc(100dvh-2.4vh)] sm:w-[min(1520px,97.6vw)]"
            role="dialog"
            data-panel={type}
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="window-title relative flex h-[30px] items-center justify-center border-b border-[#d0d0d0] bg-[linear-gradient(180deg,#f7f7f7_0%,#ececec_100%)] px-4 text-[13px] font-medium text-[#686868]">
              <h2 id={titleId}>{title}</h2>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleHardClose(); }}
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-[3px] border border-[#cfcfcf] bg-[#f3f3f3] text-[16px] leading-none text-[#575757] transition hover:bg-[#ebebeb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4b74ff]"
                aria-label="Close window"
              >
                ×
              </button>
            </div>

            <div className="window-tabs flex h-[30px] items-end justify-start gap-0 overflow-x-auto min-[380px]:gap-1 border-b border-[#d6d6d6] bg-[#f4f4f4] px-1 pt-1 text-[11px] min-[380px]:px-3 min-[380px]:text-[12px] [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
              {PANEL_NAV_ITEMS.map((item) => {
                const isActive = item.panel === type;

                if (isActive) {
                  return (
                    <span
                      key={item.panel}
                      data-tab={item.panel}
                      aria-current="page"
                      className="shrink-0 whitespace-nowrap rounded-t-[2px] border border-b-0 border-[#c8c8c8] bg-[#f9f9f9] px-1.5 py-[5px] min-[380px]:px-3 font-medium text-[#4a4a4a]"
                    >
                      {item.label}
                    </span>
                  );
                }

                return (
                  <a
                    key={item.panel}
                    data-tab={item.panel}
                    href={item.href}
                    onClick={(event) => {
                      if (!onSelectPanel || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      onSelectPanel(item.panel);
                    }}
                    className="shrink-0 whitespace-nowrap rounded-t-[2px] border border-b-0 border-transparent px-1.5 py-[5px] min-[380px]:px-3 text-[#525d6d] transition hover:border-[#d4d7dc] hover:bg-[#f8f8f8] hover:text-[#4a4a4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4b74ff]"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {type === "home" ? (
              <div className="window-body flex h-[calc(100%-60px)] flex-col bg-[#ededed] p-2 sm:p-3">
                <div className="window-browser flex-1 overflow-hidden border border-[#c6c6c6] bg-[#f4f4f4]">
                  <div className="flex h-[36px] items-center bg-[#0d16ff] px-3 text-[16px] text-white">
                    <span>Web Browser</span>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleHardClose(); }}
                      className="ml-auto inline-flex h-7 w-7 items-center justify-center border border-[#cfcfcf] bg-[#efefef] text-[16px] leading-none text-[#595959] transition hover:bg-[#e5e5e5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label="Close browser"
                    >
                      ×
                    </button>
                  </div>

                  <div className="flex min-w-0 items-center gap-1 overflow-hidden border-b border-[#cfcfcf] bg-[#efefef] px-1.5 py-1.5 text-[12px] text-[#535353] sm:gap-2 sm:px-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center border border-[#c8c8c8] bg-[#f8f8f8] text-[#646464]">&lt;</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center border border-[#c8c8c8] bg-[#f8f8f8] text-[#646464]">&gt;</span>
                    <span className="hidden sm:inline">URL</span>
                    <div className="min-w-0 flex-1 truncate whitespace-nowrap border border-[#cfcfcf] bg-white px-1.5 py-[5px] text-[11px] leading-[17px] text-[#565656] sm:px-2 sm:text-[12px]">
                      <span className="sm:hidden">{compactBrowserDisplayUrl}</span>
                      <span className="hidden sm:inline">{browserDisplayUrl}</span>
                    </div>
                    <a
                      href={browserLink ?? browserUrl ?? "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-7 shrink-0 items-center justify-center border border-[#c8c8c8] bg-[#f8f8f8] px-2.5 text-[#575757] transition hover:bg-[#ececec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4b74ff] sm:px-4"
                    >
                      Go
                    </a>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleHardClose(); }}
                      className="hidden h-7 shrink-0 items-center justify-center border border-[#c8c8c8] bg-[#f8f8f8] px-4 text-[#575757] transition hover:bg-[#ececec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4b74ff] sm:inline-flex"
                    >
                      Stop
                    </button>
                  </div>

                  <div className="block h-[calc(100%-78px)] overflow-hidden bg-white">{children}</div>
                </div>
              </div>
            ) : (
              <div className="window-body flex h-[calc(100%-60px)] min-w-0 flex-col overflow-hidden bg-[#ededed] p-2 md:p-3 lg:flex-row xl:p-4">
                {type === "projects" ? (
                  <ProjectNavigation activeId={sidebarItems.find(item => item.active)?.id}>
                    {sidebarItems.map((item) => renderSidebarItem(item, "mobile"))}
                  </ProjectNavigation>
                ) : showMobileSidebar ? (
                  <div className="window-menu mb-2 flex max-w-full shrink-0 gap-1 overflow-x-auto border border-[#cacaca] bg-[#efefef] p-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
                    {sidebarItems.map((item) => renderSidebarItem(item, "mobile"))}
                  </div>
                ) : null}

                <div
                  className="window-sidebar mr-3 hidden w-[clamp(150px,13vw,174px)] shrink-0 overflow-y-auto border border-[#a8a8a8] bg-[#efefef] lg:block"
                >
                  <div className="border-b border-[#b4b4b4] bg-[#f2f2f2] px-3 py-2 text-center text-[12px] font-semibold tracking-wide text-[#666666]">
                    {sidebarTitle}
                  </div>
                  <div className="space-y-0 py-0.5 text-[12px]">
                    {sidebarItems.map((item) => renderSidebarItem(item, "desktop"))}
                  </div>
                </div>

                <div className="window-content min-h-0 min-w-0 flex-1 overflow-hidden border border-[#c5c5c5] bg-[#f4f4f4]">
                  {children}
                </div>
              </div>
            )}
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
