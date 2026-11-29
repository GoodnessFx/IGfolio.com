import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, FlaskConical, Palette, Rocket, Search } from "lucide-react";
import { gsap, ScrollTrigger } from "../lib/motion";

const steps = [
  {
    num: "01",
    icon: Search,
    label: "Scope",
    subs: [
      "Align on goals and constraints",
      "Map user flows and edge cases",
      "Define deliverables and timeline",
      "Agree on tech stack fit",
    ],
  },
  {
    num: "02",
    icon: Palette,
    label: "Design",
    subs: [
      "Map pages and component hierarchy",
      "Design component states",
      "Plan mobile breakpoints",
      "Establish design tokens",
    ],
  },
  {
    num: "03",
    icon: Code2,
    label: "Build",
    subs: [
      "Scaffold architecture and data layer",
      "Implement features iteratively",
      "Wire up auth, payments, APIs",
      "Smart contract logic + tests",
    ],
  },
  {
    num: "04",
    icon: FlaskConical,
    label: "Test",
    subs: [
      "End-to-end flow testing",
      "Review performance and speed",
      "Security audit (contracts/auth)",
      "Cross-device QA",
    ],
  },
  {
    num: "05",
    icon: Rocket,
    label: "Ship",
    subs: [
      "Deploy to production/mainnet",
      "Configure DNS, CDN, env vars",
      "Handoff docs and walkthrough",
      "Post-launch support window",
    ],
  },
];

const technologies = [
  "React",
  "Vite",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Hono",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Solidity",
  "Foundry",
  "OpenZeppelin",
  "Viem",
  "wagmi",
  "Base L2",
];

export function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    const beam = beamRef.current;
    if (!timeline || !beam) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        beam,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 68%",
            end: "bottom 68%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        },
      );

      const triggers = gsap.utils.toArray<HTMLElement>(".process-step", timeline).map((step) =>
        ScrollTrigger.create({
          trigger: step,
          start: "top 74%",
          end: "top 42%",
          onEnter: () => step.classList.add("is-lit"),
          onLeaveBack: () => step.classList.remove("is-lit"),
        }),
      );

      return () => triggers.forEach((trigger) => trigger.kill());
    });

    return () => media.revert();
  }, []);

  return (
    <section id="process" className="section-pad" aria-labelledby="process-title">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.2, 0.75, 0.2, 1] }}
          className="mb-16 max-w-4xl"
        >
          <span className="section-label">Execution system</span>
          <h2 id="process-title" className="section-title">
            Modern stack. Real execution.
          </h2>
          <p className="body-copy mt-7 max-w-2xl">
            Full stack and Web3 foundations, structured into a clear build process that reduces surprises and ships on time.
          </p>
        </motion.div>

        <div className="marquee tech-marquee" aria-label="Technology stack">
          <div className="marquee-track">
            {[...technologies, ...technologies].map((technology, index) => (
              <span className="marquee-item" key={`${technology}-${index}`}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="process-layout">
          <div className="process-intro">
            <span className="section-label">The method</span>
            <p className="font-display text-[clamp(28px,3.2vw,46px)] font-medium leading-[1.12] tracking-[-0.035em] text-[var(--text-primary)]">
              One clear path from first question to production.
            </p>
            <p className="body-copy mt-6 max-w-md text-[15px]">
              Every phase has a purpose, a checkpoint, and a definition of done. No black boxes. No surprise handoffs.
            </p>
            <div className="mt-10 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
              <span className="h-px w-12 bg-[var(--rim-strong)]" />
              Scroll to trace the beam
            </div>
          </div>

          <div ref={timelineRef} className="process-timeline">
            <div ref={beamRef} className="process-beam" aria-hidden="true" />
            {steps.map((step) => (
              <article className="liquid-glass process-step" key={step.num}>
                <div className="process-step-head">
                  <span className="process-step-icon"><step.icon size={18} /></span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-dim)]">{step.num}</span>
                </div>
                <h3 className="card-title">{step.label}</h3>
                <ul>
                  {step.subs.map((sub) => <li key={sub}>{sub}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
