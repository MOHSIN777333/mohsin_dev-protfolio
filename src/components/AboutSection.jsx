import { about } from "../data/site";

export const AboutSection = () => {
  return (
    <section id="about" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.2fr] md:gap-24">
        <div className="reveal">
          <p className="eyebrow mb-6">01 — About</p>
          <h2 className="section-title">
            Calm, precise <span className="italic text-accent">interfaces.</span>
          </h2>
        </div>

        <div className="space-y-12">
          <div className="reveal space-y-5 text-lg leading-relaxed text-muted md:text-xl">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="border-t border-line">
            {about.services.map((s, i) => (
              <li
                key={s.title}
                className="reveal grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6"
                style={{ "--d": `${i * 100}ms` }}
              >
                <span className="pt-1 font-mono text-xs text-muted">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-medium">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
