import { useEffect, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";

export const EASE = [0.22, 1, 0.36, 1];

/*
 * A hairline that draws itself. The page's only reveal: text is always
 * visible, the rules draw in. `axis` "x" draws left to right, "y" top to bottom.
 * With reduced motion the line is simply there.
 */
export function Rule({ axis = "x", delay = 0, duration = 1.1, onLoad = false, className = "" }) {
  const reduce = useReducedMotion();
  const prop = axis === "x" ? "scaleX" : "scaleY";
  const from = { [prop]: 0 };
  const to = { [prop]: 1 };
  const trigger = onLoad ? { animate: to } : { whileInView: to, viewport: { once: true, margin: "-40px" } };
  return (
    <motion.span
      aria-hidden="true"
      initial={reduce ? false : from}
      {...trigger}
      transition={{ duration, ease: EASE, delay }}
      className={`block bg-line ${axis === "x" ? "h-px w-full origin-left" : "h-full w-px origin-top"} ${className}`}
    />
  );
}

const readDark = () => document.documentElement.classList.contains("dark");
const watchTheme = (onChange) => {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => watch.disconnect();
};

/*
 * The light switch from Miraiko Studio: the new theme spills across the page as
 * an ink splash from the point that was pressed (View Transitions API, masked by
 * /ink-splash.svg). Browsers without view transitions, and reduced motion, just swap.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(watchTheme, readDark);
  // Keep the browser's own bar (status bar, tab strip) the colour of the page in either theme.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
  }, [dark]);

  const toggle = (e) => {
    const apply = () => {
      document.documentElement.classList.toggle("dark", !dark);
      try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || box.left + box.width / 2; // a key press reports 0, 0
    const y = e.clientY || box.top + box.height / 2;
    // the splash's solid core is about a quarter of its box, so the box must reach the farthest corner four times over
    const size = 4.2 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { maskSize: ["0px 0px", `${size}px ${size}px`], maskPosition: [`${x}px ${y}px`, `${x - size / 2}px ${y - size / 2}px`] },
        // fill: hold the full splash until the transition tears down, or the old page flashes back for a frame
        { duration: 1100, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)", fill: "forwards", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggle} className="theme-toggle">
      <span className="theme-knob" aria-hidden="true">
        {dark ? <Moon size={12} strokeWidth={1.6} /> : <Sun size={12} strokeWidth={1.6} />}
      </span>
    </button>
  );
}
