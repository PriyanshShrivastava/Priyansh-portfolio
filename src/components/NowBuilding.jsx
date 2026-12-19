import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { NOW_BUILDING } from "../content";
import { Rule } from "./ui";

const STATUS = { building: "Building", live: "Live", experiment: "Experiment" };

const SLIDE = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

function Row({ project, index }) {
  const href = project.live || project.github;
  const links = [
    project.live && { label: "Visit site", href: project.live },
    project.github && { label: "Source", href: project.github },
  ].filter(Boolean);

  return (
    <li className="group relative py-10 md:py-14">
      <Rule delay={0.04 * (index % 4)} />
      {/* The hover line: draws across the row's top edge in the signal colour. */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

      <p className="flex items-baseline justify-between gap-4 text-sm text-muted">
        <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className={project.status === "live" ? "text-fg" : undefined}>{STATUS[project.status]}</span>
      </p>

      <h3 className={`mt-4 text-[clamp(2.5rem,6vw,3.75rem)] leading-[0.95] tracking-[-0.02em] ${SLIDE} group-hover:translate-x-2`}>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className="draw-link">{project.name}</a>
        ) : (
          project.name
        )}
      </h3>

      <p className="mt-5 max-w-[30ch] text-xl leading-snug md:text-2xl">{project.tagline}</p>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{project.description}</p>

      {project.note && (
        <p className="mt-6 flex items-center gap-3 font-display text-lg italic">
          {/* A short rule leads the note and stretches when the row is hovered. */}
          <span aria-hidden="true" className={`h-px w-5 shrink-0 origin-left bg-accent ${SLIDE} group-hover:scale-x-[2.2]`} />
          <span className={`min-w-0 ${SLIDE} group-hover:translate-x-4`}>{project.note}</span>
        </p>
      )}

      {/* The spec: a small title block, the same drawing convention as the hero's. */}
      <dl className="mt-8 grid max-w-xl grid-cols-[5.5rem_minmax(0,1fr)] border border-line text-sm">
        <dt className="border-b border-r border-line px-3 py-2.5 text-muted">Stack</dt>
        <dd className={`px-3 py-2.5 ${links.length ? "border-b border-line" : ""}`}>{project.stack.join(", ")}</dd>
        {links.length > 0 && (
          <>
            <dt className="border-r border-line px-3 py-2.5 text-muted">Links</dt>
            <dd className="flex flex-wrap gap-x-5 px-3 py-2.5">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rule-link">{l.label}</a>
              ))}
            </dd>
          </>
        )}
      </dl>
    </li>
  );
}

export default function NowBuilding() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // The margin line fills as the list scrolls past: how far through the work you are.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const live = NOW_BUILDING.filter((p) => p.status === "building").length;
  // Re-renders only when the index changes, not on every scroll frame.
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(NOW_BUILDING.length - 1, Math.max(0, Math.round(v * (NOW_BUILDING.length - 1))));
    setCurrent((c) => (c === i ? c : i));
  });

  return (
    <section id="building" aria-labelledby="building-title" className="mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-36">
      <div ref={ref} className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="building-title" className="text-5xl leading-[0.95] tracking-[-0.02em] md:text-6xl">
            Now building
          </h2>
          <p className="mt-6 max-w-xs text-muted">
            {NOW_BUILDING.length} projects, {live} in active development. Designed, built and shipped by me, mostly for India.
          </p>
          {/* A measured gauge: one tick per project, filling as the list scrolls past. */}
          <div aria-hidden="true" className="mt-12 hidden items-stretch gap-4 lg:flex">
            <div className="relative h-72 w-px bg-line">
              <motion.span style={{ scaleY: reduce ? 1 : fill }} className="absolute inset-0 origin-top bg-fg" />
              {NOW_BUILDING.map((p, i) => (
                <span
                  key={p.name}
                  style={{ top: `${(i / (NOW_BUILDING.length - 1)) * 100}%` }}
                  className={`absolute left-0 h-px w-3 transition-colors duration-300 ${i <= current ? "bg-fg" : "bg-line"}`}
                />
              ))}
            </div>
            <p className="self-end text-sm tabular-nums text-muted">
              <span className="text-fg">{String(current + 1).padStart(2, "0")}</span> / {String(NOW_BUILDING.length).padStart(2, "0")}
              <br />
              {NOW_BUILDING[current].name}
            </p>
          </div>
        </div>

        <div>
          <ol>
            {NOW_BUILDING.map((p, i) => <Row key={p.name} project={p} index={i} />)}
          </ol>
          <Rule />
        </div>
      </div>
    </section>
  );
}
