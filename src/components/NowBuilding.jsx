import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { NOW_BUILDING } from "../content";
import { Rule } from "./ui";

const STATUS = { building: "Building", live: "Live", experiment: "Experiment" };

function Row({ project, index }) {
  const href = project.live || project.github;
  return (
    <li className="group relative">
      <Rule delay={0.04 * (index % 4)} />
      {/* The hover line: draws across the row's top edge in the signal colour. */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 py-7 md:grid-cols-[3rem_minmax(0,1fr)_9rem] md:py-9">
        <span className="pt-2 text-sm tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0">
          <h3 className="text-[clamp(2rem,4vw,3rem)] leading-none tracking-[-0.015em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className="draw-link">{project.name}</a>
            ) : (
              project.name
            )}
          </h3>
          <p className="mt-4 max-w-[54ch] text-muted">{project.description}</p>
          {project.note && (
            <p className="mt-4 flex items-center gap-3 font-display text-lg italic">
              {/* A short rule leads the note and stretches when the row is hovered. */}
              <span aria-hidden="true" className="h-px w-5 shrink-0 origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-[2.2]" />
              <span className="min-w-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4">{project.note}</span>
            </p>
          )}
          <p className="mt-4 text-sm text-muted">{project.stack.join(", ")}</p>
        </div>
        <p className="col-start-2 text-sm md:col-start-auto md:pt-3 md:text-right">
          {STATUS[project.status]}
          {project.github && project.live && (
            <>
              <br />
              <a href={project.github} target="_blank" rel="noreferrer" className="rule-link text-muted">Source</a>
            </>
          )}
        </p>
      </div>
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
