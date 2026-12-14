import Icon from "./Icon";
import Reveal from "./Reveal";

/** Stitch "card-action": image, category pill + index, title, blurb and a View Project action. */
export default function ProjectCard({ project, imageClass = "h-48", headingLevel = "h3", delay = 0 }) {
  const Heading = headingLevel;

  return (
    <Reveal delay={delay} className="h-full">
      <article className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-secondary">
      <div className="flex flex-col gap-gutter-md">
        <img
          src={project.image}
          alt={project.alt}
          width="1100"
          height="1100"
          loading="lazy"
          decoding="async"
          className={`w-full ${imageClass} object-cover object-top rounded`}
        />
        <header className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md px-gutter-sm py-gutter-xs rounded-sm bg-secondary-container text-on-secondary-container">
            {project.category}
          </span>
          <span className="font-label text-label-md text-on-surface-variant tabular-nums">{project.id}</span>
        </header>
        <div className="flex flex-col gap-gutter-xs">
          <Heading className="font-title text-title-lg text-on-surface">{project.title}</Heading>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{project.description}</p>
        </div>
      </div>
      <footer className="pt-gutter-sm border-t border-outline-variant">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`View project: ${project.title} (opens in a new tab)`}
          className="group inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="group-hover:underline">View Project</span>
          <Icon
            name="arrow_forward"
            className="text-title-md transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </a>
      </footer>
      </article>
    </Reveal>
  );
}
