import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { IGMark } from "./IGMark";
import { Magnetic } from "./Magnetic";
import { useTheme } from "../hooks/useTheme";
import { gsap, scrollToElement } from "../lib/motion";

const WebGLHero = lazy(() => import("./WebGLHero").then((module) => ({ default: module.WebGLHero })));

const stats = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 15, suffix: "+", label: "Projects shipped" },
  { value: 8, suffix: "+", label: "Industries covered" },
  { value: 3, suffix: "+", label: "EVM chains deployed" },
];

const headline = [
  ["I", "build", "software"],
  ["people", "actually", "use."],
];

interface HeroProps {
  introComplete: boolean;
}

function Counter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(reduceMotion ? target : 0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.55 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active || !visible || started.current) return;
    started.current = true;

    if (reduceMotion) {
      setValue(target);
      return;
    }

    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameRef.current);
  }, [active, reduceMotion, target, visible]);

  return (
    <span ref={ref} className={visible ? "is-visible" : ""}>
      {value}
      {suffix}
    </span>
  );
}

export function Hero({ introComplete }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webglEnabled, setWebglEnabled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!introComplete) {
      setWebglEnabled(false);
      return;
    }

    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    const updateWebgl = () => {
      window.clearTimeout(timer);
      if (!desktop.matches || reduced.matches) {
        setWebglEnabled(false);
        return;
      }
      timer = window.setTimeout(() => setWebglEnabled(true), 350);
    };

    updateWebgl();
    desktop.addEventListener("change", updateWebgl);
    reduced.addEventListener("change", updateWebgl);

    return () => {
      window.clearTimeout(timer);
      desktop.removeEventListener("change", updateWebgl);
      reduced.removeEventListener("change", updateWebgl);
    };
  }, [introComplete]);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const grid = gridRef.current;
    const mark = markRef.current;
    if (!hero || !grid || !mark) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(grid, { scale: 0.955, opacity: 0.32, ease: "none" }, 0)
        .to(mark, { yPercent: 14, ease: "none" }, 0);
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero" aria-labelledby="hero-title">
      <div className="ambient-bloom" aria-hidden="true" style={{ top: "6%", right: "-8%" }} />

      <div ref={gridRef} className="section-shell hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.08 }}
          >
            <span className="availability-dot" aria-hidden="true" />
            <span className="text-[var(--text-primary)]">Available for work</span>
            <span aria-hidden="true">/</span>
            <span>Software Engineer</span>
            <span aria-hidden="true">/</span>
            <span>Web3 &amp; Full Stack</span>
          </motion.div>

          <h1 id="hero-title" className="display-title" aria-label="I build software people actually use.">
            {headline.map((line, lineIndex) => (
              <span className="hero-line" key={line.join("-")} aria-hidden="true">
                {line.map((word, wordIndex) => (
                  <motion.span
                    className="hero-word"
                    key={word}
                    initial={{ opacity: 0, y: "108%", filter: "blur(12px)" }}
                    animate={
                      introComplete
                        ? { opacity: 1, y: "0%", filter: "blur(0px)" }
                        : { opacity: 0, y: "108%", filter: "blur(12px)" }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.9,
                      delay: reduceMotion ? 0 : 0.16 + lineIndex * 0.16 + wordIndex * 0.075,
                      ease: [0.2, 0.75, 0.2, 1],
                    }}
                  >
                    {word}
                    {wordIndex < line.length - 1 ? "\u00a0" : ""}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            className="body-copy hero-subtitle"
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={introComplete ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 18, filter: "blur(8px)" }}
            transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.62 }}
          >
            Websites, apps, SaaS products, and smart contracts, built clean, shipped fast, and designed to work for real people.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.76 }}
          >
            <Magnetic>
              <button type="button" className="button-primary" onClick={() => scrollToElement("#projects")}>
                View Work
                <ArrowUpRight size={16} />
              </button>
            </Magnetic>
            <Magnetic>
              <a className="button-ghost" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText size={15} />
                View Résumé
              </a>
            </Magnetic>
          </motion.div>

          <div className="stats-grid" aria-label="Career statistics">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-number">
                  <Counter target={stat.value} suffix={stat.suffix} active={introComplete} />
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={markRef} className="hero-mark" aria-hidden="true">
          <div className="hero-mark-fallback">
            <IGMark />
          </div>
          {webglEnabled && (
            <Suspense fallback={null}>
              <WebGLHero theme={theme} />
            </Suspense>
          )}
          <div className="hero-mark-caption">
            <span>IG / Creative engineering</span>
            <span>01 — 05</span>
          </div>
        </div>
      </div>

      <button type="button" className="scroll-cue" onClick={() => scrollToElement("#projects")}>
        Scroll to explore
        <ArrowDown size={13} />
      </button>
    </section>
  );
}
