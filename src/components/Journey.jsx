import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { JOURNEY, JOURNEY_LEDE, PROFILE } from "../content";
import { EASE } from "./ui";

function Stop({ stop, last }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // The node fills once its stop reaches the middle of the screen, as the spine passes it.
  const reached = useInView(ref, { margin: "0px 0px -50% 0px", once: true });

  return (
    <li ref={ref} className={`relative pl-9 md:pl-14 ${last ? "" : "pb-14 md:pb-20"}`}>
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 size-[11px] -translate-x-[5px] rounded-full border border-fg transition-colors duration-500 ${reached ? "bg-fg" : "bg-bg"}`}
      />
      {/* A short tick reaches from the spine to the text. */}
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="absolute left-[11px] top-[11px] h-px w-5 origin-left bg-line md:w-9"
      />
      <p className="text-sm tabular-nums text-muted">{stop.period}</p>
      <h3 className="mt-2 text-3xl leading-tight tracking-[-0.015em] md:text-4xl">{stop.title}</h3>
      <p className="mt-1">{stop.org}</p>
      <p className="mt-4 max-w-[58ch] text-muted">{stop.body}</p>
    </li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="journey-title" className="text-5xl leading-[0.95] tracking-[-0.02em] md:text-6xl">
            Career journey
          </h2>
          <p className="mt-6 max-w-xs text-muted">{JOURNEY_LEDE}</p>
          <p className="mt-6 text-sm">
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="rule-link">Download the resume</a>
            <span className="text-muted"> (PDF)</span>
          </p>
        </div>

        <div ref={ref} className="relative">
          {/* The spine: a hairline track and an ink line that draws down with the scroll. */}
          <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-line" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : fill }}
            className="absolute bottom-2 left-0 top-2 w-px origin-top bg-fg"
          />
          <ol>
            {JOURNEY.map((s, i) => <Stop key={s.title} stop={s} last={i === JOURNEY.length - 1} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}
