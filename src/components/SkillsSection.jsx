import { skills } from "../data/site";

const marqueeItems = Object.values(skills).flat();

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-28 md:py-40">
      <div className="reveal mb-20 overflow-hidden border-y border-line bg-surface py-5">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span
              key={i}
              aria-hidden={i >= marqueeItems.length}
              className="font-display px-6 text-4xl italic text-muted md:text-5xl"
            >
              {name} <span className="not-italic text-accent">✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal mb-16">
          <p className="eyebrow mb-6">02 — Skills</p>
          <h2 className="section-title">Tools I reach for.</h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {Object.entries(skills).map(([group, items], i) => (
            <div
              key={group}
              className="reveal"
              style={{ "--d": `${i * 120}ms` }}
            >
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
