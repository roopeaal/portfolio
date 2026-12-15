import { InteractiveTopology } from "@/components/interactive-topology";
import { PHONE_MONTHS, PHONE_WEEKDAYS } from "@/content/phone-calendar";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import studio from "./studio/studio.module.css";
import light from "./studio/light/light.module.css";

// Render the visitor's local date and time on the first paint of the static export.
// React takes over both clocks on the first animation frame.
const initialClocks = `{
  const now = new Date();
  const clock = now.toTimeString().slice(0, 8).replaceAll(":", ".");
  document.getElementById("workspace-time").textContent = clock;
  document.getElementById("phone-time").textContent = clock.slice(0, 5);
  const day = ${JSON.stringify(PHONE_WEEKDAYS)}[now.getDay()];
  const month = ${JSON.stringify(PHONE_MONTHS)}[now.getMonth()];
  document.getElementById("phone-date").textContent = day + ", " + month + " " + now.getDate();
}`;

export function OriginalPortfolio() {
  return (
    <main>
      <noscript>
        <style>{".pt-ui { display: none }"}</style>
        <article className="mx-auto max-w-2xl space-y-5 px-6 py-10 leading-7">
          <h1 className="text-3xl font-semibold">{profile.name}</h1>
          <p>{profile.aboutIntro}</p>
          <p>{profile.experience}</p>
          <nav className="flex flex-wrap gap-5 text-[#173b72] underline">
            <a href={profile.cvHref}>CV (PDF)</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </nav>
          <h2 className="text-xl font-semibold">Projects</h2>
          {projects.map(({ slug, title, summary }) => (
            <section key={slug}>
              <h3 className="font-semibold">{title}</h3>
              <p>{summary}</p>
            </section>
          ))}
        </article>
      </noscript>
      <InteractiveTopology />
      <script dangerouslySetInnerHTML={{ __html: initialClocks }} />
    </main>
  );
}

// Only the surrounding styles vary between routes. All versions use the same
// server-rendered diagram, clock initialization and keyboard interactions.
export function DarkPortfolio() {
  return (
    <div className={studio.studio}>
      <OriginalPortfolio />
    </div>
  );
}

export function LightPortfolio({ windows }: { windows?: "mixed" | "light" }) {
  return (
    <div className={light.light} data-windows={windows}>
      <DarkPortfolio />
    </div>
  );
}
