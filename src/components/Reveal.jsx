import { useEffect, useRef, useState } from "react";

/**
 * Fades + lifts content in once as it scrolls into view.
 * Uses only opacity/transform at the design system's `surface-enter` timing,
 * and is disabled entirely for `prefers-reduced-motion`.
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-surface-enter ease-surface-enter motion-reduce:transition-none motion-reduce:transform-none ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 motion-reduce:opacity-100"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
