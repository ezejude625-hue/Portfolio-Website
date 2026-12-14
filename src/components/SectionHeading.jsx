/** Eyebrow label + headline (+ optional intro) used at the top of each section. */
export default function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", large = false }) {
  const titleCls = large
    ? "font-display text-display-lg-mobile md:text-display-lg text-balance"
    : "font-headline text-headline-lg-mobile md:text-headline-lg";

  return (
    <div className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-md uppercase tracking-widest text-primary">{eyebrow}</span>
      <Tag className={`${titleCls} text-on-surface`}>{title}</Tag>
      {intro && (
        <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">{intro}</p>
      )}
    </div>
  );
}
