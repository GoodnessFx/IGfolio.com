import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IGMark } from "./IGMark";
import { ThemeToggle } from "./ThemeToggle";
import { scrollToElement, scrollToTop } from "../lib/motion";

const navLinks = [
  { name: "Work", id: "projects" },
  { name: "Process", id: "process" },
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Contact", id: "contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => menuRef.current?.querySelector<HTMLButtonElement>("button")?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = menuRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mobileMenuOpen]);

  const goTo = (id: string) => {
    setMobileMenuOpen(false);
    window.setTimeout(() => scrollToElement(`#${id}`), mobileMenuOpen ? 180 : 0);
  };

  return (
    <>
      <motion.div
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.2, 0.75, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-[120] flex justify-center px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <div
          className={`glass-nav flex w-full max-w-[1220px] items-center justify-between gap-3 rounded-full p-2 pl-3 transition-shadow duration-500 sm:pl-4 ${
            scrolled ? "shadow-2xl" : ""
          }`}
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="flex shrink-0 items-center gap-2.5 rounded-full text-left"
            aria-label="Goodness Iyamah, back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--rim-faint)] bg-[var(--rim-faint)]">
              <IGMark className="h-5 w-7" />
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-[13px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Goodness Iyamah
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                Full Stack · Web3
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className="nav-link"
                onClick={() => goTo(link.id)}
                aria-current={activeSection === link.id ? "true" : undefined}
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button type="button" className="button-primary hidden min-h-10 px-4 text-[11px] md:inline-flex" onClick={() => goTo("contact")}>
              Let&apos;s Talk
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              className="icon-button md:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="mobile-menu md:hidden"
          >
            <span className="section-label mb-6">Navigate</span>
            {navLinks.map((link, index) => (
              <motion.button
                key={link.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.055, duration: 0.35 }}
                className="mobile-menu-link"
                onClick={() => goTo(link.id)}
              >
                {link.name}
              </motion.button>
            ))}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.055, duration: 0.35 }}
              className="button-primary mt-6"
              onClick={() => goTo("contact")}
            >
              Let&apos;s Talk
              <ArrowUpRight size={15} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
