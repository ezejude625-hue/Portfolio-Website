import Reveal from "./Reveal";

/** Home-page technology card: name + proficiency + one-line blurb. */
export function SkillCard({ skill, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm"
    >
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-title text-title-md text-on-surface">{skill.name}</span>
        <span className="font-label text-label-md text-primary tabular-nums">{skill.level}%</span>
      </div>
      <p className="font-body text-body-md text-on-surface-variant">{skill.blurb}</p>
    </Reveal>
  );
}

/** About-page stat tile: label over big number. */
export function SkillStat({ skill, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
    >
      <span className="font-label text-label-md text-primary">{skill.name}</span>
      <span className="font-title text-title-lg text-on-surface tabular-nums">{skill.level}%</span>
    </Reveal>
  );
}
