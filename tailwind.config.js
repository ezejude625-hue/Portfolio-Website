import forms from "@tailwindcss/forms";

/**
 * "Nocturne Gold" design tokens — taken directly from the Stitch design system
 * (jude_eze_portfolio_design_system.md). Do not rename these tokens; every
 * component references them.
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "midnight-navy": "#000223",
        "amber-gold": "#FFA000",
        "burnished-bronze": "#7C521B",
        "alabaster-pearl": "#FFFAFE",
        surface: "#000223",
        "on-surface": "#FFFAFE",
        "surface-container": "#141939",
        "surface-container-high": "#292E50",
        "on-surface-variant": "#C0C4EE",
        outline: "#565A78",
        "outline-variant": "#292E50",
        primary: "#FFA000",
        "on-primary": "#2B1700",
        "primary-container": "#482A00",
        "on-primary-container": "#FFDDBA",
        secondary: "#7C521B",
        "on-secondary": "#FFFAFE",
        "secondary-container": "#472A00",
        "on-secondary-container": "#FFDDB9",
        error: "#FF5449",
        "on-error": "#410002",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "section-lg": "96px",
        "page-margin": "32px",
      },
      fontFamily: {
        display: ['"Afacad Flux"', "sans-serif"],
        headline: ['"Afacad Flux"', "sans-serif"],
        title: ["Commissioner", "sans-serif"],
        body: ["Commissioner", "sans-serif"],
        label: ['"Source Code Pro"', "monospace"],
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "68px", letterSpacing: "-1.5px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.75px", fontWeight: "700" }],
        "headline-lg": ["40px", { lineHeight: "44px", letterSpacing: "-0.75px", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "32px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "headline-md": ["28px", { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "title-lg": ["20px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.25px", fontWeight: "600" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.75px", fontWeight: "500" }],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "300ms",
        "surface-exit": "200ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
  plugins: [forms],
};
