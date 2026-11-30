import { ArrowUp } from "lucide-react";
import { site } from "../data/site";

export const Footer = () => {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. Built with React.
        </p>
        <a
          href="#top"
          aria-label="Back to top"
          className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
};
