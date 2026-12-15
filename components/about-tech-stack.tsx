"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { TECH_STACK_SKILLS } from "@/components/about-tech-stack/skill-textures";

const TechStack3D = dynamic(
  () => import("@/components/about-tech-stack/tech-stack-3d").then((module) => module.TechStack3D),
  { ssr: false, loading: () => <StaticSkillCloud /> },
);

const TECHSTACK_SUBTITLE =
  "Tools and technologies I use when building, testing, and understanding real systems.";

function supportsWebGL2() {
  if (typeof window === "undefined" || !window.WebGL2RenderingContext) return false;

  try {
    // WebGL can be present in the browser but disabled for this device or session.
    const context = document.createElement("canvas").getContext("webgl2");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

export function MyTechstack() {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const compact = useMediaQuery("(max-width: 720px)");
  const [webGLAvailable] = useState(supportsWebGL2);
  const interactive = webGLAvailable && !prefersReducedMotion;

  return (
    <section
      className="h-full overflow-x-hidden overflow-y-auto overscroll-contain bg-[#050809] text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#98d0ca]"
      aria-labelledby="techstack-title"
      aria-describedby="techstack-description"
      tabIndex={0}
    >
      <div className="relative isolate flex min-h-full flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_66%,rgba(79,154,145,0.22),transparent_34%),radial-gradient(circle_at_14%_10%,rgba(121,192,184,0.09),transparent_26%),radial-gradient(circle_at_88%_18%,rgba(117,144,153,0.08),transparent_25%),linear-gradient(180deg,#0b0f10_0%,#050809_48%,#020405_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[4%] top-[46%] h-px bg-gradient-to-r from-transparent via-[#8bc5be]/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14px] border border-white/[0.075] sm:inset-5"
        />

        <header className="relative z-[3] px-6 pt-7 sm:px-11 sm:pt-9">
          <div className="mx-auto flex max-w-[1060px] items-start justify-between gap-8">
            <div className="max-w-[760px]">
              <p className="mb-3 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#98d0ca]/75 sm:text-[10px]">
                <span className="h-px w-8 bg-[#78bdb5]/70" />
                {interactive ? "Interactive systems toolkit" : "Systems toolkit"}
              </p>
              <h2
                id="techstack-title"
                className="text-[clamp(2.4rem,6vw,5.25rem)] font-light leading-[0.92] tracking-[-0.035em] text-white/95"
              >
                My Techstack
              </h2>
              <p
                id="techstack-description"
                className="mt-4 max-w-[670px] text-[clamp(0.78rem,1.3vw,0.95rem)] leading-5 text-white/62 sm:leading-6"
              >
                {TECHSTACK_SUBTITLE}
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-3 pt-4 text-right md:flex" aria-hidden="true">
              <span className="relative grid h-3 w-3 place-items-center">
                <span className="absolute h-3 w-3 rounded-full border border-[#84c7bf]/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#78bdb5] shadow-[0_0_10px_rgba(120,189,181,0.75)]" />
              </span>
              <span>
                <strong className="block text-sm font-medium tabular-nums text-white/85">
                  {TECH_STACK_SKILLS.length}
                </strong>
                <small className="block text-[8px] uppercase tracking-[0.22em] text-white/70">
                  Core technologies
                </small>
              </span>
            </div>
          </div>
        </header>

        {interactive ? (
          <>
            <div
              className="relative z-[2] min-h-[300px] flex-1 sm:min-h-[clamp(190px,52svh,330px)]"
              role="img"
              aria-label={`Interactive three-dimensional collection of ${TECH_STACK_SKILLS.length} technologies`}
            >
              <div className="absolute inset-0">
                <TechStack3D compact={compact} />
              </div>
            </div>
            <ul className="sr-only">
              {TECH_STACK_SKILLS.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </>
        ) : (
          <StaticSkillCloud />
        )}

        <footer className="relative z-[3] flex items-center justify-between px-6 pb-6 pt-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white/70 sm:px-11 sm:pb-7">
          <span className="hidden sm:inline">Frontend · Infrastructure · Security · Embedded</span>
          <span className={`mx-auto flex items-center gap-2 sm:mx-0 ${interactive ? "" : "md:hidden"}`}>
            <span className="h-1 w-1 rounded-full bg-[#78bdb5]" />
            {interactive
              ? compact ? "Touch to interact" : "Move pointer to interact"
              : `${TECH_STACK_SKILLS.length} technologies`}
          </span>
        </footer>
      </div>
    </section>
  );
}

function StaticSkillCloud() {
  return (
    <ul className="relative mx-auto flex w-full max-w-[980px] flex-1 flex-wrap content-center justify-center gap-y-4 px-4 py-6 sm:gap-y-6 sm:px-8">
      {TECH_STACK_SKILLS.map((skill) => (
        <li key={skill.name} className="flex w-1/3 min-w-[78px] flex-col items-center gap-1.5 min-[480px]:w-1/4 md:w-1/7">
          <span
            aria-hidden="true"
            className="grid aspect-square w-[clamp(54px,9vw,100px)] place-items-center rounded-full bg-[radial-gradient(circle_at_31%_24%,#d8dfdd_0%,#9da7a5_31%,#505a59_61%,#171d1e_100%)] shadow-[inset_7px_8px_10px_rgba(255,255,255,0.18),inset_-7px_-8px_10px_rgba(0,0,0,0.32)]"
          >
            <span
              className="grid h-[70%] w-[70%] place-items-center rounded-full bg-[#f5f7f6] text-[clamp(0.75rem,1.7vw,1.05rem)] font-black text-[#11191a]"
              style={{ boxShadow: `inset 0 0 0 2px ${skill.accent}` }}
            >
              {skill.icon ? (
                <svg viewBox="0 0 24 24" className="size-1/2" fill={skill.accent}>
                  <path d={skill.icon.path} />
                </svg>
              ) : (
                skill.shortName
              )}
            </span>
          </span>
          <span className="text-center text-[11px] leading-4 text-white/90 lg:text-[13px]">{skill.name}</span>
        </li>
      ))}
    </ul>
  );
}
