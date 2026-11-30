import { ArrowDownRight } from "lucide-react";
import { site } from "../data/site";

export const HeroSection = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-end px-5 pb-12 pt-32 md:px-8 md:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="reveal eyebrow mb-6">
          {site.role} — {site.location}
        </p>

        <h1 className="font-display text-[clamp(4.5rem,15vw,13rem)] leading-[0.82] tracking-[-0.03em]">
          <span className="reveal block" style={{ "--d": "80ms" }}>
            {site.firstName}
          </span>
          <span
            className="reveal block italic text-accent"
            style={{ "--d": "180ms" }}
          >
            {site.lastName}
          </span>
        </h1>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p
            className="reveal max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            style={{ "--d": "300ms" }}
          >
            {site.intro}
          </p>

          <div
            className="reveal flex flex-wrap gap-3"
            style={{ "--d": "400ms" }}
          >
            <a href="#projects" className="btn-primary">
              View work <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
