import { TopologyHero } from "@/components/topology-hero";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function HomePage() {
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
      <TopologyHero />
    </main>
  );
}
