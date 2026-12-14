import { site } from "../data/site";
import Logo from "./Logo";

const linkCls =
  "font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <Logo size="md" />
        <p className="font-label text-label-md text-on-surface-variant tabular-nums text-center">
          © {site.year} Eze Jude. All Rights Reserved.
        </p>
        <div className="flex items-center gap-gutter-md">
          <a href={site.github} target="_blank" rel="noreferrer" className={linkCls}>
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={linkCls}>
            LinkedIn
          </a>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className={linkCls}>
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
