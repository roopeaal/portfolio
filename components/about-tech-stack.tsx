"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { projects } from "@/content/projects";
import { animateStack } from "./about-tech-stack/motion";
import { skills, type Skill } from "./about-tech-stack/skills";
import styles from "./about-tech-stack/stack.module.css";

function Mark({ skill }: { skill: Skill }) {
  return (
    <svg viewBox="0 0 24 24" fill={skill.ink} aria-hidden="true">
      <path d={skill.icon} />
    </svg>
  );
}

function SkillIndex({ active, select, list, shuffle }: {
  active: number;
  select: (i: number) => void;
  list: boolean;
  shuffle: RefObject<HTMLButtonElement | null>;
}) {
  const stage = useRef<HTMLUListElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    if (!stage.current || !surface.current || !shuffle.current) return;
    return animateStack(stage.current, surface.current, shuffle.current);
  }, [list, shuffle]);

  return (
    <div className={list ? styles.index : styles.playground}>
      <ul ref={stage} aria-label="Technology examples" key={list ? "index" : "spheres"}>
        {skills.map((skill, i) => (
          <li key={skill.name}>
            <button type="button" aria-pressed={i === active} aria-controls="skill-example"
              style={{ "--enamel": skill.body } as CSSProperties}
              onClick={event => {
                select(i);
                if (event.detail) requestAnimationFrame(() =>
                  document.getElementById("skill-example")?.scrollIntoView({ block: "nearest" }));
              }}>
              <span className={styles.orb}><Mark skill={skill} /></span>
              <span className={styles.name}>{skill.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {!list && <canvas ref={surface} aria-hidden="true" />}
    </div>
  );
}

type Props = { onSelectProject?: (slug: string) => void };

function Example({ skill, onSelectProject }: Props & { skill: Skill }) {
  const project = "project" in skill ? projects.find(item => item.slug === skill.project) : undefined;
  return (
    <div id="skill-example" className={styles.example} aria-live="polite" aria-atomic="true">
      <div className={styles.identity}>
        <span style={{ backgroundColor: skill.body }}><Mark skill={skill} /></span>
        <h3>{skill.name}</h3>
      </div>
      <p>{skill.example}</p>
      {project && (
        <a href={"/?panel=projects&project=" + project.slug}
          onClick={event => {
            if (!onSelectProject || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelectProject(project.slug);
          }}>
          {project.shortTitle ?? project.title} <span aria-hidden="true">→</span>
        </a>
      )}
      {"certificate" in skill && (
        <a href={"/certifications/certificates/" + skill.certificate + ".pdf"} target="_blank" rel="noopener noreferrer">
          {skill.course} (PDF) <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

export function MyTechstack({ onSelectProject }: Props) {
  const shuffle = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(() => skills.findIndex(skill => skill.name === "Linux"));
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [showIndex, setShowIndex] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const list = showIndex || reduced;
  return (
    <section className={styles.stack} aria-labelledby="techstack-title" tabIndex={0}>
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 id="techstack-title">Tech Stack</h2>
          <p id="techstack-description">
            {list ? "Choose a skill to see how I used it." : "Select a sphere to see my work, or drag and throw it."}
          </p>
          {!reduced && (
            <button type="button" className={styles.toggle} onClick={() => setShowIndex(!list)}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {list ? <><circle cx="7" cy="7" r="5" /><circle cx="18" cy="10" r="3" /><circle cx="12" cy="18" r="4" /></>
                  : <path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13" />}
              </svg>
              {list ? "Spheres" : "List view"}
            </button>
          )}
          {!list && (
            <button type="button" ref={shuffle} className={styles.shuffle} title="Shuffle spheres" aria-label="Shuffle spheres">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-4m4-5c1.4-2 2-3 4-3h3m-3-3 3 3-3 3" />
              </svg>
            </button>
          )}
        </header>
        <SkillIndex active={active} select={setActive} list={list} shuffle={shuffle} />
        <Example skill={skills[active]} onSelectProject={onSelectProject} />
      </div>
    </section>
  );
}
