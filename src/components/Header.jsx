import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../data/site";
import Logo from "./Logo";
import Button from "./Button";
import Icon from "./Icon";

const linkBase =
  "font-body text-label-lg py-1 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 bg-surface/95 border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Logo />

        {/* Desktop / tablet navigation */}
        <nav aria-label="Primary" className="hidden sm:flex items-center gap-gutter-xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? "text-primary border-b-2 border-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button variant="nav" to="/about#contact">
            Hire Me
          </Button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary duration-state-change ease-state-change focus-ring transition-all"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="text-title-lg" />
        </button>
      </div>

      {/* Mobile navigation panel */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          // className="sm:hidden border-t border-outline-variant bg-surface"
          className={`sm:hidden overflow-hidden border-t border-outline-variant bg-surface transition-all duration-3000 ease ${
            open ? "max-h-96" : "max-h-0 border-t-0 pointer-events-none"
          }`}
          >
          <div className="px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `font-body text-label-lg px-gutter-md py-3 rounded transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "bg-surface-container text-primary"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button variant="nav" to="/about#contact" className="mt-gutter-sm" onClick={() => setOpen(false)}>
              Hire Me
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
