import Icon from "./Icon";

const shell =
  "w-full rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex items-center gap-gutter-md";

/** Stitch "card-interactive" (link) and its static variant used for Location. */
export default function ContactCard({ icon, title, detail, href, external = false, tabular = false }) {
  const body = (
    <>
      <div className="w-11 h-11 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
        <Icon name={icon} className="text-title-lg" />
      </div>
      <div className="min-w-0">
        <h3 className="font-title text-title-md text-on-surface">{title}</h3>
        <p className={`font-body text-body-md text-on-surface-variant break-words ${tabular ? "tabular-nums" : ""}`}>
          {detail}
        </p>
      </div>
    </>
  );

  if (!href) return <div className={shell}>{body}</div>;

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`${shell} transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
    >
      {body}
    </a>
  );
}
