import icons from "../data/icons";

/** Inline Material Symbols icon. Decorative by default (aria-hidden). */
export default function Icon({ name, className = "", label }) {
  const path = icons[name];
  if (!path) return null;

  return (
    <svg
      viewBox="0 -960 960 960"
      fill="currentColor"
      className={`inline-block w-[1em] h-[1em] shrink-0 ${className}`}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}
