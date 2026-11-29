import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

export { gsap, ScrollTrigger };

export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    let dispose: (() => void) | undefined;

    const sync = () => {
      dispose?.();
      dispose = undefined;
      lenisInstance = null;

      if (reduced.matches || mobile.matches) return;

      const lenis = new Lenis({
        autoRaf: false,
        duration: 0.9,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        syncTouch: false,
        anchors: true,
      });

      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      let frame = 0;
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };

      frame = requestAnimationFrame(raf);
      const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());

      dispose = () => {
        cancelAnimationFrame(frame);
        cancelAnimationFrame(refresh);
        lenis.destroy();
        if (lenisInstance === lenis) lenisInstance = null;
      };
    };

    sync();
    reduced.addEventListener("change", sync);
    mobile.addEventListener("change", sync);

    return () => {
      reduced.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
      dispose?.();
    };
  }, [enabled]);
}

export function scrollToElement(target: string | HTMLElement, offset = -88) {
  const element = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 0.95 });
    return;
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const behavior = coarse || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  window.scrollTo({ top, behavior });
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 0.95 });
    return;
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const behavior = coarse || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  window.scrollTo({ top: 0, behavior });
}
