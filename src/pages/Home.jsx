import { Link } from "react-router-dom";
import Button from "../components/Button";
import Icon from "../components/Icon";
import ProjectCard from "../components/ProjectCard";
import { SkillCard } from "../components/SkillCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { projects } from "../data/projects";
import { homeSkills } from "../data/skills";
import { site } from "../data/site";
import profile from "../assets/images/profile.webp";

const socialCls =
  "inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export default function Home() {
  useDocumentTitle(`${site.name} — ${site.role}`);

  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider">
                Available for freelance work
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Hello, I&rsquo;m <span className="text-primary">{site.name}</span>
              </h1>
              <p className="font-headline text-headline-md text-on-surface-variant">{site.role}</p>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              I specialize in building and designing user-friendly websites. I turn ideas into reality through
              clean code and smooth, purposeful functionality—crafting web experiences that feel as good to use
              as they look.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Button to="/work" icon="arrow_forward" className="w-full min-[440px]:w-auto inline-flex justify-center items-center">
                View My Work
              </Button>
              <Button to="/about#contact" variant="secondary" className="w-full min-[440px]:w-auto inline-flex justify-center items-center">
                Get In Touch
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialCls}>
                <Icon name="code" className="text-title-md" />
                <span className="font-label text-label-md">GitHub</span>
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialCls}>
                <Icon name="work" className="text-title-md" />
                <span className="font-label text-label-md">LinkedIn</span>
              </a>
              <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`} className={socialCls}>
                <Icon name="mail" className="text-title-md" />
                <span className="font-label text-label-md">Email</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="rounded-xl bg-surface-container border border-secondary p-gutter-md">
                <img
                  src={profile}
                  alt={`${site.name} — ${site.role}`}
                  width="900"
                  height="1125"
                  fetchpriority="high"
                  className="w-full aspect-square object-cover object-top rounded-lg"
                />
                <div className="pt-gutter-md flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <Icon name="terminal" className="text-primary text-title-lg" />
                    <span className="font-label text-label-md text-on-surface">{site.location}</span>
                  </div>
                  <span className="font-label text-label-md text-primary tabular-nums">8+ Core Techs</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured work */}
      <section className="border-t border-outline-variant bg-surface-container/40 py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <SectionHeading eyebrow="Selected Work" title="Featured Projects" />
            <Link
              to="/work"
              className="group inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="group-hover:underline">Explore All {projects.length} Projects</span>
              <Icon name="arrow_forward" className="text-title-md" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.id} project={project} imageClass="h-44" delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Core stack */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
        <SectionHeading eyebrow="Expertise" title="Technologies I Work With" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
          {homeSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 60} />
          ))}
        </div>
      </section>
    </>
  );
}
