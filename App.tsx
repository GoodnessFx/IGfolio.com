import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Splash from "./components/Splash";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Focus } from "./components/Focus";
import { Projects } from "./components/Projects";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollTrigger, useSmoothScroll } from "./lib/motion";

const SPLASH_KEY = "ig-splash-seen";

function shouldShowSplash() {
  try {
    return sessionStorage.getItem(SPLASH_KEY) !== "true";
  } catch {
    return true;
  }
}

function LiquidFilters() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <filter id="liquid-ripple" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="8"
            result="liquid-noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="liquid-noise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(shouldShowSplash);
  const [introComplete, setIntroComplete] = useState(!showSplash);
  const siteRef = useRef<HTMLDivElement>(null);
  useSmoothScroll(!showSplash);

  const revealHero = useCallback(() => setIntroComplete(true), []);

  const completeSplash = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_KEY, "true");
    } catch {
      // Session storage can be unavailable in privacy-restricted contexts.
    }
    setIntroComplete(true);
    setShowSplash(false);
    requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
  }, []);

  useLayoutEffect(() => {
    if (siteRef.current) siteRef.current.inert = showSplash;
  }, [showSplash]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={siteRef} className="site-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <LiquidFilters />
        <div className="ambient-grain" aria-hidden="true" />
        <Navigation />

        <main id="main-content">
          <Hero introComplete={introComplete} />
          <Focus />
          <Projects />
          <Process />
          <Services />
          <About />
          <Contact />
        </main>

        <Footer />
      </div>

      {!showSplash && <CustomCursor />}

      <AnimatePresence>
        {showSplash && <Splash onComplete={completeSplash} onReveal={revealHero} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
