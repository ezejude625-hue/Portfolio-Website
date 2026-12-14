import { useState } from "react";
import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { projects, categories } from "../data/projects";

const tabBase =
  "px-gutter-md py-2 rounded font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface";
const tabOn = "bg-primary text-on-primary";
const tabOff =
  "bg-surface-container border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface";

export default function Work() {
  useDocumentTitle("Work — Jude Eze");
  const [filter, setFilter] = useState("all");

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <SectionHeading
            as="h1"
            large
            eyebrow="My Work"
            title="Featured Projects"
          />
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            A selection of web applications, interfaces, and developer documentation I&rsquo;ve built.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
            className={`${tabBase} ${filter === "all" ? tabOn : tabOff}`}
          >
            All ({projects.length})
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`${tabBase} ${filter === c ? tabOn : tabOff}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {visible.map((project, i) => (
          <ProjectCard
            key={`${filter}-${project.id}`}
            project={project}
            headingLevel="h2"
            delay={i * 60}
          />
        ))}

        {/* Collaboration CTA — also balances the 3-column grid */}
        <Reveal delay={visible.length * 60} className="h-full">
          <article className="h-full rounded-lg bg-surface-container-high border border-secondary p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">Next Build</span>
              <h2 className="font-headline text-headline-md text-on-surface">Have a project in mind?</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                I&rsquo;m available for freelance web development, full-stack builds, and UI engineering.
              </p>
            </div>
            <div>
              <Button to="/about#contact" icon="send">
                Start a Conversation
              </Button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
