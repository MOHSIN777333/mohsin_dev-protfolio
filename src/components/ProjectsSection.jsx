import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, site } from "../data/site";

const isLink = (url) => Boolean(url && url !== "#");

const wavePaths = [
  "M0,70 C60,20 120,110 180,60 S300,10 360,50 L360,120 L0,120 Z",
  "M0,50 C70,100 130,10 200,55 S320,105 360,40 L360,120 L0,120 Z",
  "M0,80 C80,30 140,90 220,40 S330,20 360,70 L360,120 L0,120 Z",
];

// Shown when a project has no screenshot yet, so the grid never has broken images.
const PreviewFallback = ({ index }) => (
  <div aria-hidden="true" className="relative size-full overflow-hidden bg-surface">
    <div className="absolute inset-x-6 top-6 bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-line bg-paper">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-4 p-4">
        <div className="space-y-2.5">
          {[70, 55, 85, 60].map((w) => (
            <div
              key={w}
              className="h-2 rounded-full bg-line"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
        <div className="space-y-4">
          <div className="h-5 w-2/5 rounded bg-ink/80" />
          <div className="relative h-28 overflow-hidden rounded-lg bg-accent/10">
            <svg
              viewBox="0 0 360 120"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <path
                d={wavePaths[index % wavePaths.length]}
                className="fill-accent/40"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectsSection = () => {
  return (
    <section id="projects" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-16 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-6">03 — Selected work</p>
            <h2 className="section-title">
              Selected <span className="italic text-accent">projects.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <p className="max-w-sm text-muted md:text-right">
              A collection of real-world projects built with modern technologies
              and clean architecture.
            </p>
            <a
              href={site.socials[0].href}
              target="_blank"
              rel="noreferrer"
              className="btn border border-accent text-accent hover:bg-accent hover:text-accent-ink"
            >
              View all projects <ArrowUpRight size={16} />
            </a>
          </div>
        </header>

        <ul className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, i) => {
            const href = isLink(project.demoUrl)
              ? project.demoUrl
              : isLink(project.githubUrl)
                ? project.githubUrl
                : "";

            return (
              <li
                key={project.title}
                className="reveal"
                style={{ "--d": `${i * 100}ms` }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 transition-colors duration-500 hover:border-ink/25">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      />
                    ) : (
                      <div className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-105">
                        <PreviewFallback index={i} />
                      </div>
                    )}

                    {project.featured && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">
                        <span className="size-1.5 rounded-full bg-current" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow mb-3">
                          {String(i + 1).padStart(2, "0")} / Project
                        </p>
                        <h3 className="font-display text-3xl leading-tight md:text-4xl">
                          {project.title}
                        </h3>
                      </div>

                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="grid size-11 shrink-0 place-items-center rounded-full border border-accent text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink"
                        >
                          <ArrowRight size={18} />
                        </a>
                      )}
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                      {project.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};