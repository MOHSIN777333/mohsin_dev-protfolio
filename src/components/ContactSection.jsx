import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "../data/site";

const fieldClass =
  "w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // No backend is wired up, so this opens the visitor's mail app with the message pre-filled.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} <${form.email}>`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your mail app. If nothing happens, email me directly.");
  };

  return (
    <section
      id="contact"
      className="border-t border-line px-5 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto grid max-w-6xl gap-20 md:grid-cols-2">
        <div className="reveal">
          <p className="eyebrow mb-6">04 — Contact</p>
          <h2 className="section-title">
            Let&apos;s build <span className="italic text-accent">something.</span>
          </h2>

          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-12 inline-block break-all font-display text-3xl md:text-4xl"
          >
            {site.email}
          </a>

          <ul className="mt-12 space-y-5 text-muted">
            {site.phone && (
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent" />
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-ink">
                  {site.phone}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-accent" />
              {site.location}
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-accent" />
              Open to freelance and full-time roles
            </li>
          </ul>

          <ul className="mt-10 flex flex-wrap gap-2">
            {site.socials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="chip hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal space-y-8 self-start"
          style={{ "--d": "150ms" }}
        >
          <div>
            <label htmlFor="name" className="eyebrow mb-1 block">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={update}
              placeholder="Your name"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="eyebrow mb-1 block">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={update}
              placeholder="you@company.com"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="eyebrow mb-1 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={update}
              placeholder="Tell me about the project…"
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div className="flex flex-col items-start gap-4">
            <button type="submit" className="btn-primary">
              Send message
            </button>
            <p role="status" aria-live="polite" className="text-sm text-muted">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};
