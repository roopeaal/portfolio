"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

const AwardsCabinet = dynamic(
  () => import("@/components/about-awards-cabinet").then((module) => module.AwardsCabinet),
);

const MyTechstack = dynamic(
  () => import("@/components/about-tech-stack").then((module) => module.MyTechstack),
  { ssr: false },
);

export interface PanelSidebarItem {
  id: string;
  label: string;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
}

const INSTAGRAM_URL = "https://www.instagram.com/roope_aaltonen/";

function clampNumber(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const updateMatches = () => setMatches(mediaQuery.matches);

    updateMatches();
    mediaQuery.addEventListener("change", updateMatches);

    return () => {
      mediaQuery.removeEventListener("change", updateMatches);
    };
  }, [query]);

  return matches;
}

export function LinkedInPreview() {
  return (
    <div className="linkedin-profile h-full overflow-y-auto bg-[#f3f2ef] p-3 sm:p-4">
      <article className="group relative mx-auto max-w-[800px] overflow-hidden rounded-xl border border-[#d6d5d2] bg-white text-[#191919]">
        <Image src={profile.coverSrc} width={1400} height={349} alt="" className="block h-auto w-full" />
        <div className="px-4 pb-5 sm:px-6">
          <div className="mb-2 flex items-end justify-between">
            <Image
              src={profile.portraitSrc}
              alt=""
              width={160}
              height={160}
              className="relative -mt-11 size-24 rounded-full border-4 border-white bg-white sm:-mt-[72px] sm:size-36"
            />
            <span className="size-9 sm:mb-5 sm:size-11"><LinkedInGlyph /></span>
          </div>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight">{profile.name}</h2>
          <p className="mt-1 text-balance text-[16px] leading-[1.35] sm:text-[17px]">{profile.headline}</p>
          <p className="mt-2 text-sm text-[#525252]">{profile.linkedinLocation}</p>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-2 font-semibold text-white after:absolute after:inset-0 group-hover:bg-[#004182] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a66c2]"
          >
            View on LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <div className="mt-5 grid gap-4 border-t border-[#e4e4e4] pt-4 sm:grid-cols-[2fr_3fr]">
            <div>
              <h3 className="font-semibold">{profile.internship}</h3>
              <p className="mt-1 text-sm text-[#525252]">{profile.internshipDates}</p>
            </div>
            <div>
              <h3 className="font-semibold">{profile.school}</h3>
              <p className="mt-1 text-sm text-[#525252]">{profile.specialization}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function AboutPanelContent({
  section,
  onSelectProject,
  onContact,
  preview = false,
}: {
  onSelectProject?: (slug: string) => void;
  onContact?: () => void;
  section?: "profile" | "direction" | "studies" | "reliability" | "stack" | "awards";
  preview?: boolean;
}) {
  const heroLineTop = "ROOPE AALTONEN IS AN ICT ENGINEERING STUDENT";
  const heroLineBottom = "LIVING AND WORKING IN THE HELSINKI METROPOLITAN AREA";
  const portraitSrc = "/about-roope-studio.webp";
  const leftCopy = profile.aboutIntro;
  const rightCopy = profile.experience;

  if (preview) {
    return (
      <div
        className="relative h-full overflow-hidden rounded-[12px] border border-[#2f394a] p-3 text-[#d5deea]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "url('/about-vintage-wallpaper-v17.png')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="relative z-[1] grid h-full min-h-0 grid-cols-[1fr_126px_1fr] items-center gap-2">
          <p className="text-[9px] leading-4 text-[#c8d2df]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{leftCopy}</p>
          <div className="relative mx-auto h-[156px] w-[126px] overflow-hidden">
            <Image src={portraitSrc} alt={profile.name} fill sizes="126px" className="object-contain object-center scale-[1.1] [filter:contrast(1.04)_brightness(0.98)]" />
          </div>
          <p className="text-[9px] leading-4 text-[#c8d2df]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{rightCopy}</p>
        </div>
      </div>
    );
  }

  if (section === "awards") {
    return <AwardsCabinet />;
  }

  if (section === "stack") {
    return <MyTechstack onSelectProject={onSelectProject} />;
  }

  return (
    <div
      className="about-profile relative h-full w-full overflow-hidden text-[#d5deea]"
      style={{
        backgroundColor: "#1a2230",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 1,
          backgroundImage: "url('/about-vintage-wallpaper-v17.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />

      <div className="relative z-[1] h-full overflow-x-hidden overflow-y-auto">
        <div className="flex min-h-full flex-col px-4 py-4 md:px-6 md:py-5 lg:min-h-[max(530px,100%)]">
          <header className="text-center">
            <p className="mx-auto max-w-[calc(100vw-3rem)] break-words text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c6d1df] sm:max-w-full sm:text-[10px] sm:tracking-[0.28em] md:text-[11px] md:tracking-[0.34em]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
              <span className="block text-balance">{heroLineTop}</span>
              <span className="mt-1 block text-balance">{heroLineBottom}</span>
            </p>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#72829b]/40" />
              <span className="text-[16px] text-[#b7c4d7]">❦</span>
              <div className="h-px flex-1 bg-[#72829b]/40" />
            </div>
          </header>

          <div className="mt-2 grid flex-1 items-start gap-5 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_minmax(240px,34%)_minmax(0,1fr)] lg:items-center">
            <section
              className="mx-auto w-full max-w-[calc(100vw-3rem)] break-words px-2 text-left text-[13px] leading-7 text-[#d7e0eb] sm:max-w-[680px] lg:max-w-[360px] lg:px-3 lg:text-center lg:text-[clamp(14px,1.08vw,17px)] lg:leading-[1.85]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", textShadow: "0 1px 0 rgba(0,0,0,0.28)" }}
            >
              {leftCopy}
            </section>

            <figure className="order-first flex min-h-0 flex-col items-center justify-center lg:order-none lg:h-full">
              <div className="relative h-[clamp(118px,27dvh,300px)] [@media(max-height:600px)]:max-lg:h-[116px] w-full max-w-[360px] overflow-hidden lg:h-[clamp(240px,47dvh,500px)] lg:min-h-0 lg:max-w-[400px]">
                <Image
                  src={portraitSrc}
                  alt={`${profile.name} in a gold frame`}
                  fill
                  sizes="400px"
                  className="object-contain object-center [filter:contrast(1.06)_brightness(0.99)]"
                />
              </div>
              <figcaption
                className="mt-2 text-center text-[#c7d3e4]"
                style={{ textShadow: "0 1px 0 rgba(0,0,0,0.35)" }}
              >
                <span
                  className="block text-[20px] leading-[1.02] text-[#d9e2ef]"
                  style={{ fontFamily: "'Apple Chancery', 'Snell Roundhand', 'URW Chancery L', 'Brush Script MT', cursive" }}
                >
                  Roope Aaltonen
                </span>
                <span
                  className="mt-0.5 block text-[16px] leading-[1.02] text-[#aebdd2]"
                  style={{ fontFamily: "'Apple Chancery', 'Snell Roundhand', 'URW Chancery L', 'Brush Script MT', cursive" }}
                >
                  Student of Technology
                </span>
                <div className="flex flex-wrap items-baseline justify-center gap-x-5">
                  <a
                    href={profile.cvHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 border-b border-[#ccad6a] py-1 text-sm font-medium text-[#ffe0a2] hover:text-white focus-visible:outline-2"
                  >
                    View CV (PDF) <span aria-hidden="true">↗</span>
                  </a>
                  {onContact && (
                    <button
                      type="button"
                      onClick={onContact}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1.5 border-b border-[#ccad6a] py-1 text-sm! font-medium! text-[#ffe0a2] hover:text-white focus-visible:outline-2"
                    >
                      Get in touch <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </figcaption>
            </figure>

            <section
              className="mx-auto w-full max-w-[calc(100vw-3rem)] break-words px-2 text-left text-[13px] leading-7 text-[#d7e0eb] sm:max-w-[680px] lg:max-w-[360px] lg:px-3 lg:text-center lg:text-[clamp(14px,1.08vw,17px)] lg:leading-[1.85]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", textShadow: "0 1px 0 rgba(0,0,0,0.28)" }}
            >
              {rightCopy}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

const PROJECT_CARD_MEDIA: Record<
  string,
  {
    src: string;
    cardSrc?: string;
    alt: string;
    mode?: "contain" | "cover";
    backdrop?: string;
  }
> = {
  keepitgreen: {
    src: "/portfolio/project-keepitgreen-screens.webp",
    cardSrc: "/portfolio/thumbs/project-keepitgreen-screens.webp",
    alt: "Four KeepItGreen app screens showing Home, Identify, Recycling Points and Settings",
    mode: "contain",
    backdrop: "#e6efe1",
  },
  "multi-platform-iot-security-lab": {
    src: "/portfolio/project-iot-security-lab.png",
    cardSrc: "/portfolio/thumbs/project-iot-security-lab.webp",
    alt: "Cisco Modeling Labs PwnHub lab demonstration screenshot",
    mode: "cover",
    backdrop: "#050505",
  },
  "azure-speech-evaluation": {
    src: "/portfolio/project-azure-speech.svg",
    alt: "Finnish text would travel to Azure Speech and return as 48 kHz audio.",
    mode: "cover",
    backdrop: "#071d38",
  },
  "portfolio-site": {
    src: "/portfolio/project-portfolio-site.png",
    cardSrc: "/portfolio/thumbs/project-portfolio-site.webp",
    alt: "Interactive network topology portfolio homepage screenshot",
    mode: "cover",
    backdrop: "#f8fafc",
  },
  "aircraft-game-python-react": {
    src: "/portfolio/project-maanarvauspeli.png",
    cardSrc: "/portfolio/thumbs/project-maanarvauspeli.webp",
    alt: "Kristoffer Kolumbuksen jaljilla - maanarvauspeli screenshot",
    mode: "cover",
    backdrop: "#f2ebdb",
  },
  "heart-rate-monitor": {
    src: "/portfolio/project-pulsemaster-hw.jpeg",
    cardSrc: "/portfolio/thumbs/project-pulsemaster-hw.webp",
    alt: "PulseMaster hardware setup with Raspberry Pi Pico and pulse sensor",
    mode: "cover",
    backdrop: "#1f2429",
  },
  "pill-dispenser-pico": {
    src: "/portfolio/project-pill-dispenser-hardware.jpg",
    cardSrc: "/portfolio/thumbs/project-pill-dispenser-hardware.webp",
    alt: "Raspberry Pi Pico pill dispenser hardware setup with dispenser wheel, sensors and wiring",
    mode: "cover",
    backdrop: "#3a2416",
  },
  "metropolia-login-ui": {
    src: "/portfolio/project-metropolia-login-demo.png",
    cardSrc: "/portfolio/thumbs/project-metropolia-login-demo.webp",
    alt: "Phishing awareness login demo screenshot",
    mode: "cover",
    backdrop: "#eceff4",
  },
};

const PROJECTS_OVERVIEW_HREF = "?panel=projects";

const PROJECT_HERO_ACTIONS: Record<string, { href: string; label: string }> = {
  keepitgreen: {
    href: "/portfolio/keepitgreen-demonstration.mp4",
    label: "Demonstration video",
  },
  "multi-platform-iot-security-lab": {
    href: "/portfolio/iot-security-lab-demonstration.mp4",
    label: "Demonstration video",
  },
  "heart-rate-monitor": {
    href: "/portfolio/pulsemaster-demonstration.mp4",
    label: "Demonstration video",
  },
  "aircraft-game-python-react": {
    href: "https://maanarvauspeli-loader.onrender.com/",
    label: "Open live demo",
  },
};

function getProjectHref(slug: string) {
  return `${PROJECTS_OVERVIEW_HREF}&project=${encodeURIComponent(slug)}`;
}

// Keep the project catalogue and its navigation in the same deferred bundle.
export const projectSlugs = new Set(projects.map((project) => project.slug));
export const projectLinks = [
  { id: "overview", label: "Overview", href: PROJECTS_OVERVIEW_HREF },
  ...projects.map(({ slug, title, shortTitle }) => ({
    id: slug,
    label: shortTitle ?? title,
    href: getProjectHref(slug),
  })),
];

function extractUrls(text: string): string[] {
  return Array.from(text.matchAll(/https?:\/\/\S+/gi)).map((match) => match[0].replace(/[),.;]+$/, ""));
}

function evidenceLabel(evidence: string[], url: string, index: number) {
  // Repository links share a label. Links to individual files use their own descriptions.
  if (/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(url)) return "View on GitHub";
  const entry = evidence.find(item => item.endsWith(url));
  const label = entry?.slice(0, -url.length).trim().replace(/:$/, "");
  return label || `Reference ${index + 1}`;
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function ProjectMarqueeCard({
  project,
  onSelectProject,
  size = "overview",
  tabIndex,
}: {
  project: (typeof projects)[number];
  onSelectProject?: (slug: string) => void;
  size?: "overview" | "compact";
  tabIndex?: number;
}) {
  const media = PROJECT_CARD_MEDIA[project.slug];
  const cardMediaSrc = media?.cardSrc ?? media?.src;
  const [failedMediaSrc, setFailedMediaSrc] = useState<string | null>(null);
  const mediaFailed = Boolean(cardMediaSrc && failedMediaSrc === cardMediaSrc);
  const mediaShapeClass = size === "compact" ? "aspect-[16/10]" : "aspect-[16/10]";

  return (
    <a
      href={getProjectHref(project.slug)}
      onClick={(event) => {
        if (!onSelectProject || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onSelectProject(project.slug);
      }}
      className="group block w-full rounded-[10px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7f35] focus-visible:ring-offset-2"
      aria-label={`Open project: ${project.shortTitle ?? project.title}`}
      tabIndex={tabIndex}
    >
      <article className="overflow-hidden rounded-[12px] border border-[#79c271] bg-[#edf8df] transition duration-200 group-hover:border-[#4f9b47]">
        <div className={`relative overflow-hidden ${mediaShapeClass}`}>
          {media && cardMediaSrc && !mediaFailed ? (
            <>
              <div className="absolute inset-0 z-0" style={{ background: media.backdrop ?? "#edf6df" }} />
              <Image
                src={cardMediaSrc}
                alt={media.alt}
                fill
                sizes={size === "compact" ? "220px" : "(max-width: 1024px) 78vw, 420px"}
                className={`relative z-[1] opacity-100 transition duration-300 group-hover:scale-[1.02] ${media.mode === "cover" ? "object-cover object-center" : "object-contain object-center p-1"}`}
                draggable={false}
                loading="lazy"
                onError={() => {
                  setFailedMediaSrc(cardMediaSrc);
                }}
              />
            </>
          ) : (
            <div className="absolute inset-0 z-[1] flex items-center justify-center bg-[#e8f5d9] px-6 text-center">
              <span
                className="text-[clamp(1.05rem,2.2vw,1.35rem)] font-semibold leading-[1.2] tracking-[0.01em] text-[#2a5b2b]"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {project.shortTitle ?? project.title}
              </span>
            </div>
          )}
          {size === "overview" ? (
            <div className="project-label pointer-events-none absolute bottom-2 left-2 z-[2] flex max-w-[calc(100%-1rem)] translate-y-0 items-center gap-2 rounded-[11px] border border-[#79c271] bg-[#edf8df]/96 px-3 py-2 opacity-100 shadow-[0_8px_18px_rgba(58,125,46,0.18)] transition duration-200 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
              <span className="h-7 w-1 shrink-0 rounded-full bg-[#58b94f]" />
              <span className="min-w-0 text-[#163f81]">
                <span className="block text-[8px] font-semibold uppercase tracking-[0.2em] text-[#29528f]">Project</span>{" "}
                <span className="block truncate text-[12px] font-semibold leading-tight">{project.shortTitle ?? project.title}</span>
              </span>
            </div>
          ) : null}
        </div>
      </article>
    </a>
  );
}

type ProjectMarqueeLaneDirection = "up" | "down" | "left" | "right";

type ProjectMarqueeLaneProps = {
  items: (typeof projects)[number][];
  direction: ProjectMarqueeLaneDirection;
  onSelectProject?: (slug: string) => void;
};

const HORIZONTAL_MARQUEE_SEGMENT_COUNT = 6;
const HORIZONTAL_MARQUEE_CENTER_SEGMENT = 2;
const HORIZONTAL_MARQUEE_BASE_DURATION_SECONDS = 22;
const HORIZONTAL_MARQUEE_SEGMENT_SHIFT_PERCENT = -(100 / HORIZONTAL_MARQUEE_SEGMENT_COUNT);

function ProjectMarqueeLane(props: ProjectMarqueeLaneProps) {
  if (props.direction === "left" || props.direction === "right") {
    return <ProjectHorizontalMarqueeLane {...props} />;
  }

  return <ProjectVerticalMarqueeLane {...props} />;
}

function ProjectHorizontalMarqueeLane({
  items,
  direction,
  onSelectProject,
}: ProjectMarqueeLaneProps) {
  const laneRef = useRef<HTMLDivElement>(null);
  useHorizontalScroll(laneRef);
  const segmentRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const resumeTimeoutRef = useRef<number | null>(null);
  const wrapFrameRef = useRef<number | null>(null);
  const segmentWidthRef = useRef(0);
  const initializedRef = useRef(false);
  const programmaticScrollUntilRef = useRef(0);
  const pointerActiveRef = useRef(false);
  const touchActiveRef = useRef(false);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const clearResumeTimer = useCallback(() => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    clearResumeTimer();
    setPaused(true);
  }, [clearResumeTimer]);

  const resumeSoon = useCallback((delay = 420) => {
    clearResumeTimer();

    const resumeWhenReleased = () => {
      if (pointerActiveRef.current || touchActiveRef.current) {
        resumeTimeoutRef.current = window.setTimeout(resumeWhenReleased, 120);
        return;
      }

      setPaused(false);
      resumeTimeoutRef.current = null;
    };

    resumeTimeoutRef.current = window.setTimeout(resumeWhenReleased, delay);
  }, [clearResumeTimer]);

  const normalizeScrollPosition = useCallback(() => {
    const lane = laneRef.current;
    const segmentWidth = segmentWidthRef.current;
    if (!lane || segmentWidth <= 0) return;

    const center = segmentWidth * HORIZONTAL_MARQUEE_CENTER_SEGMENT;
    const min = segmentWidth * 1.5;
    const max = segmentWidth * (HORIZONTAL_MARQUEE_SEGMENT_COUNT - 2.5);
    const current = lane.scrollLeft;
    if (current >= min && current <= max) return;

    const offset = ((((current - center) % segmentWidth) + segmentWidth) % segmentWidth);
    programmaticScrollUntilRef.current = performance.now() + 120;
    lane.scrollLeft = center + offset;
  }, []);

  const scheduleNormalizeScrollPosition = useCallback(() => {
    if (wrapFrameRef.current) return;
    wrapFrameRef.current = window.requestAnimationFrame(() => {
      wrapFrameRef.current = null;
      normalizeScrollPosition();
    });
  }, [normalizeScrollPosition]);

  useEffect(() => {
    const lane = laneRef.current;
    const segment = segmentRef.current;
    if (!lane || !segment || items.length === 0) return;

    const syncSegmentWidth = () => {
      const nextWidth = segment.scrollWidth;
      if (nextWidth <= 0) return;

      const previousWidth = segmentWidthRef.current;
      segmentWidthRef.current = nextWidth;

      if (!initializedRef.current || previousWidth <= 0) {
        initializedRef.current = true;
        programmaticScrollUntilRef.current = performance.now() + 180;
        lane.scrollLeft = nextWidth * HORIZONTAL_MARQUEE_CENTER_SEGMENT;
        return;
      }

      if (Math.abs(nextWidth - previousWidth) > 0.5) {
        const ratio = lane.scrollLeft / previousWidth;
        programmaticScrollUntilRef.current = performance.now() + 180;
        lane.scrollLeft = ratio * nextWidth;
        scheduleNormalizeScrollPosition();
      }
    };

    syncSegmentWidth();

    let resizeFrame = 0;
    const observer = new ResizeObserver(() => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        syncSegmentWidth();
      });
    });
    observer.observe(segment);

    return () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      observer.disconnect();
    };
  }, [items.length, scheduleNormalizeScrollPosition]);

  useEffect(() => {
    return () => {
      clearResumeTimer();
      if (wrapFrameRef.current) {
        window.cancelAnimationFrame(wrapFrameRef.current);
        wrapFrameRef.current = null;
      }
    };
  }, [clearResumeTimer]);

  const pauseForPointer = useCallback(() => {
    pointerActiveRef.current = true;
    pause();
  }, [pause]);

  const resumeAfterPointer = useCallback(() => {
    pointerActiveRef.current = false;
    resumeSoon(280);
  }, [resumeSoon]);

  const pauseForTouch = useCallback(() => {
    touchActiveRef.current = true;
    pause();
  }, [pause]);

  const resumeAfterTouch = useCallback(() => {
    touchActiveRef.current = false;
    resumeSoon(280);
  }, [resumeSoon]);

  const segmentIndexes = useMemo(() => Array.from({ length: HORIZONTAL_MARQUEE_SEGMENT_COUNT }, (_, index) => index), []);
  const shouldPauseMotion = paused || prefersReducedMotion;
  const marqueeTrackStyle = useMemo(
    () => ({
      "--project-marquee-duration": `${HORIZONTAL_MARQUEE_BASE_DURATION_SECONDS}s`,
      "--project-marquee-shift": `${HORIZONTAL_MARQUEE_SEGMENT_SHIFT_PERCENT}%`,
    }) as CSSProperties,
    [],
  );
  const handleScroll = useCallback(() => {
    scheduleNormalizeScrollPosition();

    if (performance.now() < programmaticScrollUntilRef.current) return;

    pause();
    if (!pointerActiveRef.current && !touchActiveRef.current) {
      resumeSoon(360);
    }
  }, [pause, resumeSoon, scheduleNormalizeScrollPosition]);

  return (
    <div
      ref={laneRef}
      className="project-marquee-lane h-full w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden overscroll-x-contain select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      data-paused={shouldPauseMotion ? "true" : "false"}
      onPointerDown={pauseForPointer}
      onPointerUp={resumeAfterPointer}
      onPointerCancel={resumeAfterPointer}
      onTouchStart={pauseForTouch}
      onTouchEnd={resumeAfterTouch}
      onTouchCancel={resumeAfterTouch}
      onScroll={handleScroll}
      onWheelCapture={() => {
        pause();
        resumeSoon(360);
        scheduleNormalizeScrollPosition();
      }}
    >
      <div className="project-marquee-track flex h-full w-max items-center" data-direction={direction} style={marqueeTrackStyle}>
        {segmentIndexes.map((segmentIndex) => (
          <div
            key={`segment-${segmentIndex}`}
            ref={segmentIndex === HORIZONTAL_MARQUEE_CENTER_SEGMENT ? segmentRef : undefined}
            className="flex h-full w-max items-center gap-4 pr-4"
          >
            {items.map((project) => (
              <div key={`${project.slug}-${segmentIndex}`} className="w-[min(68vw,310px)] shrink-0">
                <ProjectMarqueeCard
                  project={project}
                  onSelectProject={onSelectProject}
                  tabIndex={segmentIndex === HORIZONTAL_MARQUEE_CENTER_SEGMENT ? undefined : -1}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVerticalMarqueeLane({
  items,
  direction,
  onSelectProject,
}: ProjectMarqueeLaneProps) {
  const laneRef = useRef<HTMLDivElement>(null);
  const segmentRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(1);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const lane = laneRef.current;
    const segment = segmentRef.current;
    if (!lane || !segment || !items.length) return;

    const speed = direction === "up" ? -20 : 20;
    let height = 0;
    let autoTop = 0;
    let remainder = 0;
    let pausedUntil = 0;
    let frame = 0;
    let lastTime = 0;
    let keyboardFocus = false;
    let pointer: { id: number; y: number; dragged: boolean } | null = null;
    let suppressClick = false;

    const pause = () => {
      pausedUntil = performance.now() + 700;
      remainder = 0;
    };

    // Keep an identical run of cards above and below the visible area.
    // Recentring by a whole run leaves each card at the same screen position.
    const moveTo = (top: number) => {
      const min = (copies - 0.5) * height;
      if (height && !keyboardFocus && (top < min || top >= min + height)) {
        top = min + ((top - min) % height + height) % height;
      }
      if (top !== lane.scrollTop) lane.scrollTop = top;
      autoTop = lane.scrollTop;
    };

    const measure = () => {
      const next = segment.offsetHeight;
      if (!next) return;
      // A tall viewport can show more than one complete set at once.
      const needed = Math.max(1, Math.ceil(lane.clientHeight / next - 0.5));
      if (needed !== copies) {
        setCopies(needed);
        return;
      }
      const progress = height ? (lane.scrollTop / height - copies) : 0;
      height = next;
      moveTo((copies + progress) * height);
    };

    // On the heading or the gap, scroll both lanes. On a card, only move
    // its own lane. Apply the delta before wrapping so a fast wheel event
    // cannot get clipped at the end of the scroller or lost on a frame.
    let wheelRemainder = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const target = event.target instanceof Element && event.target.closest("[data-project-lane]");
      if (target && target !== lane) return;
      keyboardFocus = false;
      pause();
      if (target && !event.cancelable) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? lane.clientHeight : 1;
      wheelRemainder += event.deltaY * unit;
      const pixels = Math.trunc(wheelRemainder);
      wheelRemainder -= pixels;
      moveTo(lane.scrollTop + pixels);
    };

    const onScroll = () => {
      if (lane.scrollTop === autoTop) return;
      pause();
      moveTo(lane.scrollTop);
    };

    const tick = (time: number) => {
      const seconds = clampNumber(time - lastTime, 0, 50) / 1000;
      lastTime = time;
      if (height && !pointer && !keyboardFocus && time >= pausedUntil && !document.hidden) {
        // scrollTop is rounded in several engines. Retain the fraction across
        // frames so that 20 px/s still moves at 60, 120 and 144 Hz.
        remainder += speed * seconds;
        const pixels = Math.trunc(remainder);
        if (pixels) {
          remainder -= pixels;
          moveTo(lane.scrollTop + pixels);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const onFocus = (event: FocusEvent) => {
      keyboardFocus = event.target instanceof Element && event.target.matches(":focus-visible");
    };
    const onBlur = () => {
      keyboardFocus = false;
      pause();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      keyboardFocus = false;
      suppressClick = false;
      pointer = { id: event.pointerId, y: event.clientY, dragged: false };
      pause();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id || event.pointerType !== "mouse") return;
      const distance = pointer.y - event.clientY;
      if (!pointer.dragged && Math.abs(distance) < 5) return;
      if (!pointer.dragged) {
        lane.setPointerCapture(pointer.id);
        pointer.dragged = true;
        suppressClick = true;
      }
      pointer.y = event.clientY;
      moveTo(lane.scrollTop + distance);
    };
    const release = (event: Event) => {
      if (!pointer || ("pointerId" in event && event.pointerId !== pointer.id)) return;
      pointer = null;
      pause();
    };
    const onClick = (event: MouseEvent) => {
      if (!suppressClick || !event.detail) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };
    const preventDrag = (event: DragEvent) => event.preventDefault();

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(lane);
    observer.observe(segment);
    const listeners = new AbortController();
    const { signal } = listeners;
    lane.addEventListener("scroll", onScroll, { passive: true, signal });
    const gallery = lane.closest<HTMLElement>("[data-project-gallery]") ?? lane;
    gallery.addEventListener("wheel", onWheel, { passive: false, signal });
    lane.addEventListener("focusin", onFocus, { signal });
    lane.addEventListener("focusout", onBlur, { signal });
    lane.addEventListener("pointerdown", onPointerDown, { signal });
    lane.addEventListener("pointermove", onPointerMove, { signal });
    lane.addEventListener("dragstart", preventDrag, { signal });
    lane.addEventListener("click", onClick, { capture: true, signal });
    window.addEventListener("pointerup", release, { signal });
    window.addEventListener("pointercancel", release, { signal });
    window.addEventListener("blur", release, { signal });
    if (!prefersReducedMotion) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    return () => {
      listeners.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [copies, direction, items, prefersReducedMotion]);

  return (
    <div
      ref={laneRef}
      data-project-lane={direction}
      className="h-full min-h-0 w-full overflow-x-hidden overflow-y-auto overscroll-y-contain select-none [overflow-anchor:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {Array.from({ length: copies * 2 + 1 }, (_, index) => {
        const primary = index === copies;
        return (
          <div
            key={index - copies}
            ref={primary ? segmentRef : undefined}
            aria-hidden={primary ? undefined : true}
            className="space-y-5 pb-5"
          >
            {items.map((project) => (
              <ProjectMarqueeCard
                key={project.slug}
                project={project}
                onSelectProject={onSelectProject}
                tabIndex={primary ? undefined : -1}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function ProjectsPanelContent({
  selectedProjectSlug,
  preview = false,
  onSelectProject,
  onShowOverview,
  onShowSkills,
}: {
  selectedProjectSlug?: string | null;
  preview?: boolean;
  onSelectProject?: (slug: string) => void;
  onShowOverview?: () => void;
  onShowSkills?: () => void;
}) {
  const selectedProject = useMemo(
    () => projects.find((project) => project.slug === selectedProjectSlug) ?? null,
    [selectedProjectSlug],
  );

  const overviewProjectOrder = useMemo(() => {
    const withMedia = projects.filter((project) => Boolean(PROJECT_CARD_MEDIA[project.slug]));
    const withoutMedia = projects.filter((project) => !PROJECT_CARD_MEDIA[project.slug]);
    return [...withMedia, ...withoutMedia];
  }, []);

  const leftLaneProjects = useMemo(() => {
    const items = overviewProjectOrder.filter((_, index) => index % 2 === 0);
    return items.length > 0 ? items : overviewProjectOrder;
  }, [overviewProjectOrder]);

  const rightLaneProjects = useMemo(() => {
    const items = overviewProjectOrder.filter((_, index) => index % 2 === 1);
    return items.length > 0 ? items : overviewProjectOrder;
  }, [overviewProjectOrder]);
  const mobileSecondLaneProjects = useMemo(
    () => [...rightLaneProjects, ...leftLaneProjects],
    [leftLaneProjects, rightLaneProjects],
  );
  const isLargeProjectLayout = useMediaQuery("(min-width: 1024px)");
  const [failedHeroImageSrc, setFailedHeroImageSrc] = useState<string | null>(null);
  const [heroActionCue, setHeroActionCue] = useState<{ x: number; y: number; slug: string } | null>(null);

  const updateHeroActionCue = useCallback((event: ReactMouseEvent<HTMLElement>, slug: string) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const labelWidth = 184;
    const labelHeight = 34;
    const x = clampNumber(event.clientX - bounds.left + 16, 10, Math.max(10, bounds.width - labelWidth));
    const y = clampNumber(event.clientY - bounds.top + 16, 10, Math.max(10, bounds.height - labelHeight));
    setHeroActionCue({ x, y, slug });
  }, []);

  if (preview) {
    return (
      <div className="h-full overflow-hidden rounded-[12px] border border-[#bcd7a8] bg-[linear-gradient(180deg,#dff2ce_0%,#d4ecbf_100%)] p-3 text-[#16345e]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35587d]">Discover</p>
        <h3 className="mt-1 text-[18px] font-semibold leading-[1.04] text-[#16345e]">Projects I have built</h3>
        <div className="mt-3 grid h-[calc(100%-68px)] min-h-0 grid-cols-2 gap-2">
          {[...leftLaneProjects.slice(0, 2), ...rightLaneProjects.slice(0, 2)].slice(0, 4).map((project) => (
            <div key={project.slug} className="min-h-0">
              <ProjectMarqueeCard project={project} onSelectProject={onSelectProject} size="compact" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!selectedProject) {
    return (
      <div
        className="h-full w-full overflow-y-auto bg-[linear-gradient(180deg,#d6edc3_0%,#cbe7b1_100%)] p-0 text-[#1d3658] lg:overflow-hidden"
        data-project-gallery
      >
        <div className="grid min-h-full gap-0 lg:h-full lg:min-h-0 lg:grid-cols-[minmax(230px,0.58fr)_minmax(0,1.42fr)] xl:grid-cols-[minmax(280px,0.62fr)_minmax(0,1.38fr)]">
          <section className="flex items-center px-5 py-5 md:px-7 lg:min-h-0 lg:py-8 xl:px-8">
            <div className="max-w-[320px] lg:max-w-[340px] xl:max-w-[390px]">
              <h2 className="text-[clamp(2.35rem,11vw,3.4rem)] font-bold leading-[0.92] tracking-[-0.065em] text-[#123f82] md:text-[clamp(4.1rem,7.5vw,6.25rem)] lg:text-[min(clamp(3.6rem,5.8vw,5.75rem),17dvh)]">
                <span className="block">Discover</span>
                <span className="block">projects I</span>
                <span className="block">have built</span>
              </h2>
            </div>
          </section>

          <section className="grid min-h-[390px] gap-3 overflow-hidden px-4 pb-5 md:px-5 lg:h-full lg:min-h-0 lg:grid-cols-2 lg:gap-5 lg:py-0">
            {isLargeProjectLayout ? (
              <>
                <div className="h-full min-h-0">
                  <ProjectMarqueeLane items={leftLaneProjects} direction="up" onSelectProject={onSelectProject} />
                </div>
                <div className="h-full min-h-0">
                  <ProjectMarqueeLane items={rightLaneProjects} direction="down" onSelectProject={onSelectProject} />
                </div>
              </>
            ) : (
              <>
                <div className="h-[178px] min-w-0 overflow-hidden">
                  <ProjectMarqueeLane items={overviewProjectOrder} direction="left" onSelectProject={onSelectProject} />
                </div>
                <div className="h-[178px] min-w-0 overflow-hidden">
                  <ProjectMarqueeLane items={mobileSecondLaneProjects} direction="right" onSelectProject={onSelectProject} />
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    );
  }

  const selectedProjectMedia = PROJECT_CARD_MEDIA[selectedProject.slug];
  const heroImageFailed = Boolean(selectedProjectMedia?.src && failedHeroImageSrc === selectedProjectMedia.src);
  const overviewParagraphs = selectedProject.overview?.length ? selectedProject.overview : [selectedProject.objective];
  const resultParagraphs = splitParagraphs(selectedProject.result);
  const whatIDidItems = selectedProject.whatIDid?.length ? selectedProject.whatIDid : [selectedProject.implementation];
  const technicalHighlightItems = selectedProject.technicalHighlights?.length
    ? selectedProject.technicalHighlights
    : [selectedProject.technicalScope, selectedProject.environment, selectedProject.validation];
  const skillsItems = selectedProject.skillsDemonstrated?.length ? selectedProject.skillsDemonstrated : [selectedProject.learned];
  const employerPointItems = selectedProject.employerPoints ?? [];
  const projectNotes = selectedProject.evidence.filter((item) => extractUrls(item).length === 0);
  const heroAction = PROJECT_HERO_ACTIONS[selectedProject.slug] ?? null;
  const projectLinks = Array.from(new Set([
    ...(heroAction ? [heroAction.href] : []),
    ...selectedProject.evidence.flatMap(extractUrls),
  ]));
  const activeHeroActionCue = heroActionCue?.slug === selectedProject.slug ? heroActionCue : null;
  const projectSectionClass = "border-t border-[#c7dda7] pt-5";
  const projectHeadingClass = "text-[13px] font-semibold uppercase tracking-[0.18em] text-[#244a73]";
  const projectParagraphClass = "mt-3 max-w-[calc(100vw-3.5rem)] break-words text-[15px] leading-7 text-[#1f334a] md:max-w-[76ch]";
  const projectListClass = "mt-3 max-w-[calc(100vw-3.5rem)] space-y-2.5 break-words text-[15px] leading-7 text-[#1f334a] md:max-w-none";
  const projectChipClass = "rounded-full border border-[#b7d79b] bg-[#f8fff0] px-3 py-1.5 text-[12px] font-medium text-[#244a73]";

  return (
    <div className="project-detail h-full w-full overflow-x-hidden overflow-y-auto bg-[#f5faed] text-[#1f334a]">
      <article className="mx-auto w-full max-w-[min(920px,calc(100vw-1rem))] overflow-hidden px-5 py-6 md:px-8 md:py-8">
        <header>
          <h2 className="max-w-[calc(100vw-3.5rem)] break-words text-[clamp(1.45rem,7.8vw,3.45rem)] font-semibold leading-[0.98] tracking-[-0.028em] text-[#173b72] [overflow-wrap:anywhere] md:max-w-[820px] md:text-[clamp(2rem,4.2vw,3.45rem)]">
            {selectedProject.title}
          </h2>
          <p className="mt-4 max-w-[calc(100vw-3.5rem)] break-words text-[16px] leading-7 text-[#24405f] md:max-w-[76ch] md:text-[17px] md:leading-8">{selectedProject.summary}</p>
          {projectLinks.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {projectLinks.map((url, linkIndex) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#9cc47a] bg-[#f8fff0] px-3 py-1.5 text-[12px] font-semibold text-[#173b72] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7f35]"
                >
                  {url === heroAction?.href ? heroAction.label : evidenceLabel(selectedProject.evidence, url, linkIndex)}
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <figure className="mt-6 max-w-[calc(100vw-3.5rem)] overflow-hidden rounded-[14px] border border-[#a5ca86] bg-[#edf8df] md:max-w-none">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {selectedProjectMedia && !heroImageFailed ? (
              <>
                <div className="absolute inset-0 z-0" style={{ background: selectedProjectMedia.backdrop ?? "#edf2f7" }} />
                {heroAction ? (
                  <a
                    href={heroAction.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={heroAction.label}
                    className="absolute inset-0 z-[1] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3d7f35]"
                    onMouseEnter={(event) => updateHeroActionCue(event, selectedProject.slug)}
                    onMouseMove={(event) => updateHeroActionCue(event, selectedProject.slug)}
                    onMouseLeave={() => setHeroActionCue(null)}
                  >
                    <Image
                      src={selectedProjectMedia.src}
                      alt={selectedProjectMedia.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 920px"
                      className={selectedProjectMedia.mode === "cover" ? "object-cover object-center" : "object-contain object-center p-4"}
                      draggable={false}
                      loading="eager"
                      onError={() => {
                        if (selectedProjectMedia?.src) setFailedHeroImageSrc(selectedProjectMedia.src);
                      }}
                    />
                    <span
                      className="pointer-events-none absolute z-[3] hidden rounded-full border border-[#89bd68] bg-[#f8fff0]/96 px-3 py-1.5 text-[12px] font-semibold text-[#173b72] opacity-0 shadow-[0_10px_22px_rgba(36,74,38,0.18)] transition-opacity duration-150 md:inline-flex"
                      style={{
                        left: activeHeroActionCue ? `${activeHeroActionCue.x}px` : "16px",
                        top: activeHeroActionCue ? `${activeHeroActionCue.y}px` : "16px",
                        opacity: activeHeroActionCue ? 1 : 0,
                      }}
                    >
                      {heroAction.label}
                    </span>
                  </a>
                ) : (
                  <Image
                    src={selectedProjectMedia.src}
                    alt={selectedProjectMedia.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 920px"
                    className={`relative z-[1] ${selectedProjectMedia.mode === "cover" ? "object-cover object-center" : "object-contain object-center p-4"}`}
                    draggable={false}
                    loading="eager"
                    onError={() => {
                      if (selectedProjectMedia?.src) setFailedHeroImageSrc(selectedProjectMedia.src);
                    }}
                  />
                )}
              </>
            ) : (
              <div className="absolute inset-0 z-[1] flex items-center justify-center px-6 text-center">
                <span className="text-[clamp(1.2rem,2.8vw,2rem)] font-semibold tracking-tight text-[#163f81]">{selectedProject.title}</span>
              </div>
            )}
          </div>
        </figure>

        <section className={`${projectSectionClass} mt-7`}>
          <h3 className={projectHeadingClass}>Overview</h3>
          {overviewParagraphs.map((paragraph) => (
            <p key={paragraph} className={projectParagraphClass}>{paragraph}</p>
          ))}
        </section>

        <section className="mt-7 grid gap-7 border-t border-[#c7dda7] pt-5 lg:grid-cols-2">
          <div>
            <h3 className={projectHeadingClass}>What I did</h3>
            <ul className={projectListClass}>
              {whatIDidItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5faa51]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={projectHeadingClass}>Technical highlights</h3>
            <ul className={projectListClass}>
              {technicalHighlightItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5faa51]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${projectSectionClass} mt-7`}>
          <h3 className={projectHeadingClass}>Result</h3>
          {resultParagraphs.map((paragraph) => (
            <p key={paragraph} className={projectParagraphClass}>{paragraph}</p>
          ))}
        </section>

        <section className="mt-7 grid gap-7 border-t border-[#c7dda7] pt-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <h3 className={projectHeadingClass}>Skills demonstrated</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {skillsItems.map((item) => (
                <span key={item} className={projectChipClass}>{item}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className={projectHeadingClass}>Tech stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProject.stack.map((item) => (
                <span key={item} className={projectChipClass}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {employerPointItems.length > 0 ? (
          <section className={`${projectSectionClass} mt-7`}>
            <h3 className={projectHeadingClass}>Key takeaways</h3>
            <ol className={projectListClass}>
              {employerPointItems.map((item, itemIndex) => (
                <li key={item} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-semibold text-[#346a2c]">{itemIndex + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {projectNotes.length > 0 ? (
          <section className={`${projectSectionClass} mt-7`}>
            <h3 className={projectHeadingClass}>Notes</h3>
            <ul className={projectListClass}>
              {projectNotes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5faa51]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#c7dda7] pt-4 text-sm text-[#173b72]">
          <button type="button" className="cursor-pointer py-2 font-semibold! hover:underline" onClick={onShowOverview}>
            <span aria-hidden="true">←</span> All projects
          </button>
          <button type="button" className="cursor-pointer py-2 font-semibold! hover:underline" onClick={onShowSkills}>
            Explore my tech stack
          </button>
          <a className="py-2 font-semibold hover:underline" href={profile.cvHref} target="_blank" rel="noopener noreferrer">
            View CV (PDF) <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </article>
    </div>
  );
}



export function ContactPanelContent({
  section = "overview",
  preview = false,
}: {
  section?: "overview";
  preview?: boolean;
}) {
  void section;
  const [contactDraft, setContactDraft] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [sendFeedback, setSendFeedback] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const missingFields = useMemo(
    () => ({
      name: contactDraft.name.trim().length === 0,
      email: contactDraft.email.trim().length === 0,
      message: contactDraft.message.trim().length === 0,
    }),
    [contactDraft],
  );
  const hasMissingFields = missingFields.name || missingFields.email || missingFields.message;

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    setSubmitAttempted(true);

    if (hasMissingFields) {
      event.currentTarget.querySelector<HTMLElement>(
        missingFields.name ? '[name="Name"]' : missingFields.email ? '[name="Email"]' : '[name="Message"]',
      )?.focus();
      setSendFeedback({
        kind: "error",
        text: "Please fill in all fields before sending.",
      });
      return;
    }

    const safeName = contactDraft.name.trim();
    const safeEmail = contactDraft.email.trim();
    const safeMessage = contactDraft.message.trim();

    setSendFeedback(null);
    setIsSending(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        signal: controller.signal,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: safeName,
          email: safeEmail,
          message: safeMessage,
          _subject: `Portfolio contact from ${safeName}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const result = await response.json();
      if (!response.ok || (result?.success !== true && result?.success !== "true")) {
        throw new Error("Form submit failed");
      }

      setSendFeedback({ kind: "ok", text: "Thanks! Your message has been submitted." });
      setContactDraft({ name: "", email: "", message: "" });
      setSubmitAttempted(false);
    } catch {
      setSendFeedback({
        kind: "error",
        text: `Could not confirm submission. Please email me at ${profile.email}.`,
      });
    } finally {
      window.clearTimeout(timeout);
      setIsSending(false);
    }
  };

  if (preview) {
    return (
      <div className="h-full overflow-hidden rounded-[12px] border border-[#cf8b66] bg-[linear-gradient(180deg,#ef651f_0%,#e65415_100%)] p-1 text-white">
        <div className="relative grid h-full min-h-0 grid-cols-[1.02fr_0.98fr] overflow-hidden rounded-[10px] border border-white/20">
          <section className="relative flex min-h-0 flex-col bg-[linear-gradient(180deg,#ef6a24_0%,#e8591a_100%)] p-3 pb-0">
            <h3 className="relative z-[1] text-[18px] font-extrabold leading-[0.94] tracking-[-0.018em]">
              <span className="block">Let&apos;s build</span>
              <span className="flex items-baseline gap-1.5">
                <span>something</span>
                <span>great</span>
              </span>
              <span className="block text-[1em]">together.</span>
            </h3>
            <div className="relative z-[1] mt-1.5 space-y-0.5 text-[9.5px] text-white/96">
              <p>{profile.phone}</p>
              <p>{profile.email}</p>
              <p>{profile.location}</p>
            </div>
            <div className="relative z-[1] mt-2 min-h-0 flex-1">
              <div className="relative h-full w-[88%] min-h-[120px] border border-[#e3bcc1]/90 bg-[#f2e5ea] p-1">
                <Image
                  src="/contact-splash-cup.png"
                  alt="3D splash cup illustration"
                  fill
                  sizes="220px"
                  className="object-contain object-center p-0.5"
                />
              </div>
            </div>
          </section>

          <section className="relative flex min-h-0 flex-col bg-[#e95a1b] p-0">
            <div className="min-h-0 flex-[0_0_82%] bg-[#f3e6eb] p-3">
              <h4 className="text-[20px] font-extrabold leading-[0.98] text-[#8b3f1c]">Fill in your details</h4>
              <div className="mt-2.5 flex flex-col gap-2">
                <div className="rounded-full bg-[#eb5f1f] px-3 py-2 text-[10px] text-[#ffd7c4]">Name</div>
                <div className="rounded-full bg-[#eb5f1f] px-3 py-2 text-[10px] text-[#ffd7c4]">Email</div>
                <div className="min-h-[56px] rounded-[20px] bg-[#eb5f1f] px-3 py-2 text-[10px] text-[#ffd7c4]">Message</div>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center justify-items-center gap-1.5 px-2 pb-1.5 pt-1.5">
              <SocialLogoLink href={profile.linkedin} label="LinkedIn" className="!h-10 !w-10 !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
                <LinkedInGlyph />
              </SocialLogoLink>
              <SocialLogoLink href={INSTAGRAM_URL} label="Instagram" className="!h-10 !w-10 !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
                <InstagramGlyph />
              </SocialLogoLink>
              <SocialLogoLink href="https://www.facebook.com/roope.aaltonen.5" label="Facebook" className="!h-10 !w-10 !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
                <FacebookGlyph />
              </SocialLogoLink>
              <SocialLogoLink href={profile.github} label="GitHub" className="!h-10 !w-10 !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
                <GitHubGlyph />
              </SocialLogoLink>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page h-full w-full overflow-y-auto rounded-none bg-[linear-gradient(170deg,#c3460c_0%,#bd400d_46%,#ef651f_100%)] text-[#1f120b] ">
      <div className="contact-page-layout relative grid min-h-full gap-0 lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)]">
        <section className="contact-page-intro relative flex min-h-0 flex-col px-5 pb-0 pt-6 text-white sm:px-7 lg:min-h-0 lg:px-9 lg:pt-7">
          <h2 className="contact-page-heading relative z-[2] w-full max-w-none text-[clamp(2.45rem,14vw,4rem)] font-extrabold leading-[0.88] tracking-[-0.03em] text-white [text-shadow:0_2px_0_rgba(118,48,20,0.22)] lg:max-w-[700px] lg:text-[clamp(2rem,4.7vw,4.35rem)]">
            <span className="block">Let&apos;s build</span>
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-0">
              <span>something</span>
              <span>great</span>
            </span>
            <span className="block text-[1em]">together.</span>
          </h2>

          <div className="contact-page-details relative z-[2] mt-4 space-y-1 text-[clamp(18px,1.9vw,26px)] font-medium leading-[1.12] text-white/98">
            <a href={profile.phoneHref} className="block w-fit transition hover:text-[#ffe9db]">{profile.phone}</a>
            <a href={`mailto:${profile.email}`} className="block w-fit transition hover:text-[#ffe9db]">{profile.email}</a>
            <p>{profile.location}</p>
          </div>

          <div className="contact-page-art relative z-[2] mt-5 flex min-h-0 flex-none items-end lg:mt-4 lg:min-h-0 lg:flex-1">
            <div className="contact-page-art-frame relative h-[320px] w-full overflow-hidden border border-b-0 border-[#ecb8ce]/85 bg-[#f3e6eb] sm:h-[380px] lg:h-full lg:min-h-[320px] lg:w-[88%] lg:border-b lg:bg-[#f2e3ea]">
              <Image
                src="/contact-splash-cup.png"
                alt="3D splash cup"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain object-center p-3"
                draggable={false}
              />
            </div>
          </div>
        </section>

        <aside className="contact-page-form-column relative -mt-px flex min-h-0 flex-col px-5 pb-6 pt-0 sm:px-7 lg:mt-0 lg:min-h-0 lg:pl-0 lg:pr-7">
          <div className="contact-page-form-card relative z-[2] flex min-h-0 w-full flex-col border border-t-0 border-[#ecb8ce]/85 bg-[#f3e6eb] px-5 pb-7 pt-7 shadow-[0_14px_28px_rgba(76,28,15,0.1)] sm:px-8 lg:min-h-0 lg:flex-[0_0_80%] lg:border-0">
            <h3 className="contact-page-form-title max-w-full text-[clamp(2.05rem,9.5vw,3.25rem)] font-semibold leading-[1.03] text-[#8b3f1c]">Fill in your details</h3>

            <form onSubmit={handleContactSubmit} className="contact-page-form mt-5 flex min-h-0 flex-1 flex-col gap-3.5">
              <input
                name="Name"
                aria-label="Name"
                aria-required="true"
                readOnly={isSending}
                type="text"
                placeholder="Name"
                autoComplete="name"
                value={contactDraft.name}
                onChange={(event) => {
                  setContactDraft((prev) => ({ ...prev, name: event.target.value }));
                  setSendFeedback(null);
                }}
                aria-invalid={submitAttempted && missingFields.name}
                className={`contact-page-input min-w-0 w-full rounded-full border bg-[#b5400d] px-5 py-3.5 text-[16px] text-white placeholder:text-white outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#793419] sm:text-[17px] ${
                  submitAttempted && missingFields.name ? "border-[#bb2d2d]" : "border-[#d1652c]"
                }`}
              />
              <input
                name="Email"
                aria-label="Email"
                aria-required="true"
                readOnly={isSending}
                type="email"
                placeholder="Email"
                autoComplete="email"
                value={contactDraft.email}
                onChange={(event) => {
                  setContactDraft((prev) => ({ ...prev, email: event.target.value }));
                  setSendFeedback(null);
                }}
                aria-invalid={submitAttempted && missingFields.email}
                className={`contact-page-input min-w-0 w-full rounded-full border bg-[#b5400d] px-5 py-3.5 text-[16px] text-white placeholder:text-white outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#793419] sm:text-[17px] ${
                  submitAttempted && missingFields.email ? "border-[#bb2d2d]" : "border-[#d1652c]"
                }`}
              />
              <textarea
                name="Message"
                aria-label="Message"
                aria-required="true"
                readOnly={isSending}
                placeholder="Write your message..."
                autoComplete="off"
                value={contactDraft.message}
                onChange={(event) => {
                  setContactDraft((prev) => ({ ...prev, message: event.target.value }));
                  setSendFeedback(null);
                }}
                aria-invalid={submitAttempted && missingFields.message}
                className={`contact-page-message min-h-[168px] w-full min-w-0 flex-1 resize-y rounded-[28px] border bg-[#b5400d] px-5 py-4 text-[16px] leading-7 text-white placeholder:text-white outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#793419] sm:min-h-[180px] sm:rounded-[34px] sm:text-[17px] lg:resize-none ${
                  submitAttempted && missingFields.message ? "border-[#bb2d2d]" : "border-[#d1652c]"
                }`}
              />

              <div className="contact-page-submit pt-1">
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center justify-center rounded-full border border-[#1a6e62] bg-[#1e6d63] px-8 py-2.5 text-[17px] font-semibold text-white transition hover:bg-[#248073]"
                >
                  {isSending ? "Sending..." : "Send"}
                </button>
                {sendFeedback ? (
                  <p role="status" className={`mt-2 text-[13px] ${sendFeedback.kind === "ok" ? "text-[#226430]" : "text-[#9d2525]"}`}>
                    {sendFeedback.text}
                  </p>
                ) : null}
              </div>
            </form>
          </div>

          <div className="contact-page-socials relative z-[2] grid w-full grid-cols-4 items-center justify-items-center gap-2 px-3 pb-5 pt-3 sm:px-8 lg:pt-2">
            <SocialLogoLink href={profile.linkedin} label="LinkedIn" className="contact-page-social-link !h-[clamp(44px,15vw,80px)] !w-[clamp(44px,15vw,80px)] !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
              <LinkedInGlyph />
            </SocialLogoLink>
            <SocialLogoLink href={INSTAGRAM_URL} label="Instagram" className="contact-page-social-link !h-[clamp(44px,15vw,80px)] !w-[clamp(44px,15vw,80px)] !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
              <InstagramGlyph />
            </SocialLogoLink>
            <SocialLogoLink href="https://www.facebook.com/roope.aaltonen.5" label="Facebook" className="contact-page-social-link !h-[clamp(44px,15vw,80px)] !w-[clamp(44px,15vw,80px)] !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
              <FacebookGlyph />
            </SocialLogoLink>
            <SocialLogoLink href={profile.github} label="GitHub" className="contact-page-social-link !h-[clamp(44px,15vw,80px)] !w-[clamp(44px,15vw,80px)] !border-0 !bg-transparent !shadow-none hover:!translate-y-0">
              <GitHubGlyph />
            </SocialLogoLink>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SocialLogoLink({
  href,
  label,
  children,
  className,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={`group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#b8cde6] bg-white transition hover:-translate-y-[1px] hover:border-[#7ea3cc] hover:shadow-[0_8px_16px_rgba(28,76,130,0.16)] ${className ?? ""}`}
    >
      <span className="h-[62%] w-[62%]">{children}</span>
    </a>
  );
}

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.1" fill="#0A66C2" />
      <rect x="7.1" y="10.1" width="2.3" height="6.8" rx="1.15" fill="#FFFFFF" />
      <circle cx="8.25" cy="7.9" r="1.35" fill="#FFFFFF" />
      <path
        d="M11.1 10.1H13.3V11.1C13.77 10.48 14.51 10.04 15.53 10.04C17.37 10.04 18.35 11.15 18.35 13.36V16.9H16.02V13.83C16.02 12.83 15.66 12.22 14.83 12.22C13.92 12.22 13.43 12.83 13.43 13.83V16.9H11.1V10.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="igGradient" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9CE34" />
          <stop offset="38%" stopColor="#EE2A7B" />
          <stop offset="68%" stopColor="#6228D7" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" fill="url(#igGradient)" />
      <rect x="7" y="7" width="10" height="10" rx="3.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.55" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16.65" cy="7.6" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#1877F2" />
      <path
        d="M13.39 19.9V12.7H15.72L16.07 10H13.39V8.3C13.39 7.52 13.6 6.99 14.78 6.99H16.16V4.55C15.49 4.49 14.81 4.44 14.13 4.45C11.69 4.45 10.33 5.94 10.33 8.64V10H7.88V12.7H10.33V19.9H13.39Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function GitHubGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#111827" />
      <path
        d="M12 6.45C8.83 6.45 6.25 9.07 6.25 12.3C6.25 14.88 7.88 17.06 10.16 17.83C10.46 17.89 10.56 17.7 10.56 17.54V16.58C8.92 16.94 8.58 15.86 8.58 15.86C8.31 15.16 7.93 14.98 7.93 14.98C7.39 14.61 7.97 14.62 7.97 14.62C8.57 14.66 8.89 15.25 8.89 15.25C9.43 16.2 10.31 15.92 10.59 15.75C10.64 15.35 10.8 15.09 10.98 14.93C9.67 14.78 8.29 14.26 8.29 12.01C8.29 11.37 8.52 10.84 8.9 10.41C8.84 10.25 8.65 9.61 8.96 8.75C8.96 8.75 9.47 8.58 10.56 9.31C11.05 9.17 11.56 9.1 12.07 9.09C12.58 9.1 13.09 9.17 13.58 9.31C14.67 8.58 15.18 8.75 15.18 8.75C15.49 9.61 15.3 10.25 15.24 10.41C15.62 10.84 15.85 11.37 15.85 12.01C15.85 14.27 14.46 14.78 13.14 14.93C13.37 15.13 13.57 15.52 13.57 16.11V17.54C13.57 17.7 13.67 17.9 13.97 17.83C16.24 17.05 17.86 14.88 17.86 12.3C17.86 9.07 15.29 6.45 12 6.45Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
