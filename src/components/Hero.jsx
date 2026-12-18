import { motion, useReducedMotion } from "motion/react";
import { NOW_BUILDING, PROFILE } from "../content";
import { EASE, Rule } from "./ui";

/*
 * The signature: a drafting dimension line under the name that measures the
 * span of the work, database at one end, pixel at the other. Both halves grow
 * out from the centre label, then the end ticks drop.
 */
function DimensionLine() {
  const reduce = useReducedMotion();
  const grow = (origin, delay) => ({
    initial: reduce ? false : { scaleX: 0 },
    animate: { scaleX: 1 },
    transition: { duration: 1.2, ease: EASE, delay },
    className: `h-px flex-1 bg-fg ${origin}`,
  });
  const tick = (delay) => ({
    initial: reduce ? false : { scaleY: 0 },
    animate: { scaleY: 1 },
    transition: { duration: 0.4, ease: EASE, delay },
    className: "h-4 w-px origin-center bg-fg",
  });

  return (
    <figure className="mt-10 md:mt-14">
      <div aria-hidden="true" className="flex items-center">
        <motion.span {...tick(1.7)} />
        <motion.span {...grow("origin-right", 0.6)} />
        <span className="px-4 text-sm text-muted">full stack</span>
        <motion.span {...grow("origin-left", 0.6)} />
        <motion.span {...tick(1.7)} />
      </div>
      <figcaption className="mt-2 flex justify-between text-sm text-muted">
        <span>database</span>
        <span className="sr-only"> to </span>
        <span>pixel</span>
      </figcaption>
    </figure>
  );
}

const TITLE_BLOCK = [
  ["Sheet", "Portfolio"],
  ["Based", PROFILE.location],
  ["Now", NOW_BUILDING.slice(0, 3).map((p) => p.name).join(", ")],
  ["Revision", String(new Date().getFullYear())],
];

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex flex-col pb-16 pt-10 md:min-h-[calc(100svh-4rem)] md:justify-center md:py-12">
      <span aria-hidden="true" className="drafting-grid" />
      <Rule onLoad delay={0.1} duration={1.4} />
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:px-10">
        <h1 id="hero-title" className="py-6 text-[clamp(3.25rem,10.5vw,9.5rem)] leading-[0.92] tracking-[-0.025em] md:py-8">
          Priyansh
          <br />
          Shrivastava
        </h1>
        {/* The title block in the corner of a drawing sheet. */}
        <motion.dl
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mb-8 hidden w-64 border border-line text-sm md:block"
        >
          {TITLE_BLOCK.map(([k, v], i) => (
            <div key={k} className={`grid grid-cols-[4.5rem_minmax(0,1fr)] ${i ? "border-t border-line" : ""}`}>
              <dt className="border-r border-line px-3 py-2 text-muted">{k}</dt>
              <dd className="px-3 py-2">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
      <Rule onLoad delay={0.3} duration={1.4} />

      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
        <DimensionLine />

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="max-w-md text-xl leading-snug md:text-2xl">{PROFILE.intro}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={`mailto:${PROFILE.email}`} className="bg-fg px-6 py-3.5 text-[15px] font-medium text-bg transition-opacity hover:opacity-85 active:opacity-75">
              Get in touch
            </a>
            <a href="#building" className="rule-link text-[15px]">
              See current work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
