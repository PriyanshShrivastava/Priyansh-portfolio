import { useEffect } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import NowBuilding from "./components/NowBuilding";
import Journey from "./components/Journey";
import { About, Archive, Contact, Writing } from "./components/Sections";
import { Rule, ThemeToggle } from "./components/ui";
import { PROFILE } from "./content";

const LINKS = [
  ["Work", "#building"],
  ["Journey", "#journey"],
  ["About", "#about"],
  ["Writing", "#writing"],
  ["Contact", "#contact"],
];

// A running head, like the top margin of a drawing sheet: the name, the sections, the theme.
function RunningHead() {
  // The safe-area padding carries the header up behind the phone's status bar, so nothing scrolls into that strip.
  return (
    <header className="sticky top-0 z-40 bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 text-sm md:px-10">
      <a href="#top" className="font-medium">
        <span className="sm:hidden">Priyansh</span>
        <span className="hidden sm:inline">{PROFILE.name}</span>
      </a>
      <nav aria-label="Sections" className="flex items-center gap-5">
        <ul className="hidden gap-5 text-muted lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="draw-link transition-colors hover:text-fg">{label}</a>
            </li>
          ))}
        </ul>
        <ul className="flex gap-4 text-muted lg:hidden">
          <li><a href="#building" className="draw-link">Work</a></li>
          <li><a href="#journey" className="draw-link">Journey</a></li>
          <li><a href="#contact" className="draw-link text-fg">Contact</a></li>
        </ul>
        <ThemeToggle />
      </nav>
      </div>
      <Rule onLoad duration={1.6} />
    </header>
  );
}

export default function App() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true });
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <>
      <a href="#building" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <RunningHead />
      <main>
        <Hero />
        <NowBuilding />
        <Journey />
        <About />
        <Archive />
        <Writing />
      </main>
      <Contact />
    </>
  );
}
