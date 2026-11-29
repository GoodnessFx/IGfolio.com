import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/motion";

interface ScrollSceneProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollScene({ children, className = "" }: ScrollSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        stage,
        { scale: 0.985, y: 24, opacity: 0.55 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 92%",
            end: "top 48%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={rootRef} className={`scroll-scene ${className}`}>
      <div ref={stageRef} className="scroll-scene-stage">
        {children}
      </div>
    </div>
  );
}
