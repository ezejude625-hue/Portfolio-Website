import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Logo({ size = "lg" }) {
  const text = size === "lg" ? "text-title-lg" : "text-title-md";
  return (
    <Link
      to="/"
      aria-label={`${site.name} — home`}
      className={`font-label ${text} text-on-surface flex items-center gap-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
    >
      <span className="text-primary">&lt;</span>
      <span>{site.shortName}</span>
      <span className="text-primary">/&gt;</span>
    </Link>
  );
}
