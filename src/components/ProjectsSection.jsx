import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, site } from "../data/site";

// 👇 Paste your GitHub profile link here, e.g. "https://github.com/your-name"
// It is used on every card that has no githubUrl of its own.
const GITHUB_PROFILE = "";

// Turns a value from data/site.js into a usable URL.
// "" or "#" means "no link". "my-app.vercel.app" gets https:// added,
// otherwise the browser would treat it as a page on your own site.
const toUrl = (value) => {
  const url = typeof value === "string" ? value.trim() : "";
  if (!url || url === "#") return "";
  // Ignore sample links, they do not open a real page
  if (/your-live-project\.com|github\.com\/(username|your-name)(\/|$)/i.test(url)) return "";
  if (/^(https?:\/\/|\/)/i.test(url)) return url;

  const looksLikeDomain =
    /^(www\.[^\s/]+|([a-z0-9-]+\.)+(com|app|dev|io|net|org|pk|me|co|xyz|site|online|tech))([/?#]|$)/i;

  return looksLikeDomain.test(url) ? `https://${url}` : url;
};

const externalProps = { target: "_blank", rel: "noopener noreferrer" };

const wavePaths = [
  "M0,70 C60,20 120,110 180,60 S300,10 360,50 L360,120 L0,120 Z",
  "M0,50 C70,100 130,10 200,55 S320,105 360,40 L360,120 L0,120 Z",
  "M0,80 C80,30 140,90 220,40 S330,20 360,70 L360,120 L0,120 Z",
];

// Shown when a project has no screenshot (or it fails to load).
const PreviewFallback = ({ index }) => (
  <div aria-hidden="true" className="relative size-full overflow-hidden bg-surface">
    <div className="absolute inset-x-2 top-3 bottom-0 overflow-hidden rounded-t-md border border-b-0 border-line bg-paper md:inset-x-5 md:top-0 md:rounded-t-xl">
      <div className="hidden items-center gap-1.5 border-b border-line px-4 py-3 md:flex">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-2 p-2 md:gap-4 md:p-4">
        <div className="space-y-1 md:space-y-2.5">
          {[70, 55, 85, 60].map((width) => (
            <div
              key={width}
              className="h-1 rounded-full bg-line md:h-2"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>
        <div className="space-y-1.5 md:space-y-4">
          <div className="h-2 w-2/5 rounded-sm bg-ink/80 md:h-5 md:rounded" />
          <div className="relative h-9 overflow-hidden rounded bg-accent/10 md:h-28 md:rounded-lg">
            <svg
              viewBox="0 0 360 120"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <path d={wavePaths[index % wavePaths.length]} className="fill-accent/60" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// "Mouse" = desktop with real hover. On touch screens the buttons stay visible.
const styles = {
  card: [
    "group relative isolate grid h-full grid-cols-[88px_minmax(0,1fr)_auto] content-start items-center gap-3 rounded-2xl border border-line p-3.5",
    "sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:gap-x-[18px] sm:gap-y-2 sm:p-[22px]",
    "md:flex md:flex-col md:items-stretch md:gap-0 md:p-0",
    "has-[h3_:focus-visible]:outline-2 has-[h3_:focus-visible]:outline-offset-[3px] has-[h3_:focus-visible]:outline-violet-400",
    // Glow while tapping on phones and tablets
    "active:border-violet-400/70 active:shadow-[0_0_22px_rgba(124,92,246,0.35)]",
  ].join(" "),

  // Lift + glow on mouse hover
  cardHover: [
    "transition-all duration-500 ease-out motion-reduce:transition-none",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-2",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:has-[:focus-visible]:-translate-y-2",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_0_22px_rgba(124,92,246,0.4),0_0_60px_rgba(76,80,230,0.25)]",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:has-[:focus-visible]:shadow-[0_0_22px_rgba(124,92,246,0.4),0_0_60px_rgba(76,80,230,0.25)]",
    "motion-reduce:!translate-y-0",
  ].join(" "),

  // Blue to purple gradient border
  glowBorder: [
    "pointer-events-none absolute -inset-px z-30 hidden rounded-[inherit] p-[2px] opacity-0 transition-opacity duration-500",
    "[background-image:linear-gradient(225deg,#e0dcff,#7c6cf0_35%,#3b6fe0_65%,#9b4dff)]",
    "[mask-image:linear-gradient(#000_0_0),linear-gradient(#000_0_0)] [mask-clip:content-box,border-box] [mask-composite:exclude]",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:block",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:group-has-[:focus-visible]:opacity-100",
  ].join(" "),

  // Covers the preview; empty space lets clicks pass to the card link
  overlay: [
    "pointer-events-none absolute inset-x-0 top-0 z-20 hidden aspect-[16/10] items-end justify-center rounded-t-[15px] p-[18px] md:flex",
    "bg-gradient-to-t from-black/65 to-transparent to-65%",
    "transition-opacity duration-500 motion-reduce:transition-none",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:items-center",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:bg-none",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:bg-black/50",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:opacity-0",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
    "[@media(min-width:768px)_and_(hover:hover)_and_(pointer:fine)]:group-has-[:focus-visible]:opacity-100",
  ].join(" "),

  // Dark button with gradient outline (desktop)
  gradientButton: [
    "pointer-events-auto border-[1.5px] border-transparent text-white shadow-[0_8px_28px_rgba(99,70,230,0.35)]",
    "[background-image:linear-gradient(#121118,#121118),linear-gradient(90deg,#2f8cff,#8b5cf6,#d946ef)]",
    "[background-origin:border-box] [background-clip:padding-box,border-box]",
    "transition-transform duration-300 hover:scale-105 motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white",
  ].join(" "),

  // Round buttons (mobile)
  roundButton:
    "relative z-20 grid size-11 place-items-center rounded-full transition-transform active:scale-90",
};

// Opens the link in a new tab. If the link is not added yet,
// the button is still shown and tells the visitor so.
const Action = ({ href, onMissing, className, dimmed = true, children, ...props }) =>
  href ? (
    <a href={href} {...externalProps} className={className} {...props}>
      {children}
    </a>
  ) : (
    <button
      type="button"
      onClick={onMissing}
      className={`${className} cursor-pointer ${dimmed ? "opacity-60" : ""}`}
      {...props}
    >
      {children}
    </button>
  );

const ProjectCard = ({ project, index, githubProfile }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2500);
    return () => clearTimeout(timer);
  }, [notice]);

  const liveUrl = toUrl(project.demoUrl);
  const repoUrl = toUrl(project.githubUrl);
  const codeUrl = repoUrl || githubProfile;
  // Clicking anywhere else on the card opens this link.
  const cardUrl = liveUrl || codeUrl;

  const noLive = () => setNotice("Live link coming soon");
  const noCode = () => setNotice("GitHub link coming soon");

  const liveLabel = liveUrl
    ? `View live ${project.title} project`
    : `${project.title}: live link coming soon`;
  const codeLabel = repoUrl
    ? `View ${project.title} source code on GitHub`
    : codeUrl
      ? "View GitHub profile"
      : `${project.title}: GitHub link coming soon`;

  return (
    <article className={`${styles.card} ${styles.cardHover}`}>
      <span aria-hidden="true" className={styles.glowBorder} />

      {/* Preview: small thumbnail on mobile, large banner on desktop */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-line sm:row-span-2 sm:aspect-[4/3] md:aspect-[16/10] md:shrink-0 md:rounded-b-none md:rounded-t-[15px] md:border-0 md:border-b">
        <div className="size-full transition-transform duration-700 ease-out motion-reduce:transform-none md:group-hover:scale-105">
          {project.image && !imageFailed ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="size-full object-cover object-top"
            />
          ) : (
            <PreviewFallback index={index} />
          )}
        </div>

        {project.featured && (
          <span className="absolute left-3.5 top-3.5 hidden rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink md:block">
            Featured
          </span>
        )}
      </div>

      {/* Desktop and tablet buttons */}
      <div className={styles.overlay}>
        <Action
          href={liveUrl}
          onMissing={noLive}
          dimmed={false}
          aria-label={liveLabel}
          className={`${styles.gradientButton} inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full px-[26px] text-[15px] font-semibold`}
        >
          <ExternalLink size={17} />
          <span>{liveUrl ? "View Live Project" : "Live Link Coming Soon"}</span>
        </Action>

        <Action
          href={codeUrl}
          onMissing={noCode}
          dimmed={false}
          aria-label={codeLabel}
          title={repoUrl ? "Source code" : "GitHub"}
          className={`${styles.gradientButton} absolute right-3.5 top-3.5 grid size-11 place-items-center rounded-full`}
        >
          <FaGithub size={19} />
        </Action>
      </div>

      <div className="col-span-2 min-w-0 sm:col-span-1 sm:self-end md:self-stretch md:px-7 md:pt-7">
        <p className="eyebrow mb-3 hidden md:block">
          {String(index + 1).padStart(2, "0")} / Project
        </p>

        <h3 className="font-display text-xl leading-tight text-ink md:text-4xl">
          <Action
            href={cardUrl}
            onMissing={noLive}
            dimmed={false}
            className="text-left after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Action>
        </h3>

        <p className="mt-1 truncate text-sm text-muted md:mt-4 md:overflow-visible md:whitespace-normal md:text-[15px] md:leading-relaxed">
          {project.description}
        </p>
      </div>

      <ul className="col-span-3 flex min-w-0 flex-wrap gap-1.5 min-[420px]:col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:self-start md:self-stretch md:mt-auto md:gap-2 md:p-7">
        {project.tags?.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line px-2.5 py-[3px] font-mono text-[11px] text-muted md:px-3.5 md:py-1.5 md:text-xs"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* Mobile buttons: always visible */}
      <div className="col-span-3 flex gap-2.5 justify-self-end min-[420px]:col-span-1 min-[420px]:col-start-3 sm:row-span-2 sm:row-start-1 sm:self-center md:hidden">
        <Action
          href={liveUrl}
          onMissing={noLive}
          aria-label={liveLabel}
          className={`${styles.roundButton} bg-ink text-paper`}
        >
          <ExternalLink size={19} />
        </Action>
        <Action
          href={codeUrl}
          onMissing={noCode}
          aria-label={codeLabel}
          className={`${styles.roundButton} border border-ink/60 text-ink`}
        >
          <FaGithub size={20} />
        </Action>
      </div>

      {/* Short message when a link is not added yet */}
      <p
        role="status"
        className={`pointer-events-none absolute left-1/2 top-1/2 z-40 w-max max-w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/50 bg-[#121118] px-4 py-2 text-center text-xs font-medium text-white shadow-lg transition-opacity duration-300 ${notice ? "opacity-100" : "opacity-0"}`}
      >
        {notice}
      </p>
    </article>
  );
};

export const ProjectsSection = () => {
  const githubProfile =
    toUrl(GITHUB_PROFILE) ||
    toUrl(site.socials?.find((item) => /github\.com/i.test(item.href))?.href);
  const allProjectsUrl = githubProfile || toUrl(site.socials?.[0]?.href);

  return (
    <section id="projects" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-12 text-center md:mb-16">
          <p className="eyebrow mb-4 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-line md:w-16" />
            My work
            <span aria-hidden="true" className="h-px w-12 bg-line md:w-16" />
          </p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Some of my recent work that showcases my skills and creativity.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li
              key={project.title}
              className="reveal min-w-0"
              style={{ "--d": `${i * 100}ms` }}
            >
              <ProjectCard
                project={project}
                index={i}
                githubProfile={githubProfile}
              />
            </li>
          ))}
        </ul>

        {allProjectsUrl && (
          <div className="reveal mt-12 flex justify-center">
            <a
              href={allProjectsUrl}
              {...externalProps}
              className="btn border border-accent text-accent hover:bg-accent hover:text-accent-ink"
            >
              View all projects <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};