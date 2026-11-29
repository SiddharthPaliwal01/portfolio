import { useCallback, useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import BootScreen from "./components/BootScreen";
import MatrixRain from "./components/MatrixRain";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Projects from "./sections/Projects";
import Shell from "./sections/Shell";
import Skills from "./sections/Skills";

const BOOT_KEY = "sp-booted";

// Skip the boot intro for reduced-motion visitors and on repeat views in the same session.
function bootAlreadySeen() {
  if (prefersReducedMotion()) return true;
  try {
    return sessionStorage.getItem(BOOT_KEY) === "1";
  } catch {
    return false;
  }
}

export default function MatrixTheme() {
  const [booted, setBooted] = useState(bootAlreadySeen);
  const [rain, setRain] = useState(true);

  // Deep links like /#projects: the browser tries to jump before React has rendered, so redo it once mounted.
  useEffect(() => {
    if (!booted) return;
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [booted]);

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      /* private mode: the intro just plays again next time */
    }
    setBooted(true);
  }, []);

  return (
    <>
      <MatrixRain active={rain} />
      <div className="vignette" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      {!booted && <BootScreen onDone={finishBoot} />}

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-black focus:p-2 focus:text-matrix">
        skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero ready={booted} />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Shell rain={rain} setRain={setRain} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
