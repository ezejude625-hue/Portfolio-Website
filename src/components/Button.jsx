import { Link } from "react-router-dom";
import Icon from "./Icon";

const base =
  "inline-flex items-center justify-center gap-gutter-sm rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-ring";

const variants = {
  primary: "px-gutter-lg py-3 bg-primary text-on-primary hover:bg-amber-gold/90",
  secondary:
    "px-gutter-lg py-3 bg-surface-container border border-secondary text-on-surface hover:bg-secondary hover:text-on-secondary",
  nav: "px-gutter-lg py-2.5 bg-primary text-on-primary hover:bg-amber-gold/90",
};

/**
 * Button / link-button following the Stitch components:
 * button-primary, button-with-icon and button-secondary.
 * Pass `to` for a router link, `href` for a plain anchor, otherwise it renders a <button>.
 */
export default function Button({
  variant = "primary",
  icon,
  to,
  href,
  className = "",
  children,
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} className="text-title-md" />}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
