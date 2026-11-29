import { useEffect } from "react";
import "./lofi.css";
import Cursor from "./components/Cursor";
import { Marquee } from "./components/bits";
import { ensureLofiFonts } from "./fonts";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Mixtapes from "./sections/Mixtapes";
import Nav from "./sections/Nav";
import Postcard from "./sections/Postcard";
import Projects from "./sections/Projects";
import ReportCard from "./sections/ReportCard";
import SideA from "./sections/SideA";
import Tracklist from "./sections/Tracklist";
import { startSmoothScroll, stopSmoothScroll } from "./smoothScroll";

// Runs as soon as this chunk is fetched (during the transition), so fonts are usually ready at reveal.
ensureLofiFonts();

export default function LofiTheme() {
  useEffect(() => {
    startSmoothScroll();
    return () => stopSmoothScroll();
  }, []);

  return (
    <div className="lofi">
      <a href="#side-a" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-lofi-mustard focus:px-4 focus:py-2">
        skip to content
      </a>
      <Cursor />
      <div className="lf-grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        {/* two strips of tape crossing each other */}
        <div className="relative z-20 -my-6 py-10" aria-hidden="true">
          <Marquee items={["voice AI agents", "RAG pipelines", "full-stack products", "shipped to prod", "GANs at DRDO"]} className="-rotate-2 bg-lofi-mustard" />
          <Marquee items={["now playing: Vaani", "open to work", "GenAI", "FastAPI", "React + Next.js"]} reverse className="-mt-3 rotate-[1.5deg] bg-lofi-lav" />
        </div>
        <SideA />
        <Tracklist />
        <Projects />
        <Mixtapes />
        <ReportCard />
        <Postcard />
      </main>
      <Footer />
    </div>
  );
}
