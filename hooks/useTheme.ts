import { useCallback, useLayoutEffect, useState } from "react";

type Theme = "dark" | "light";

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ViewTransition;
};

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#000000" : "#f5f5f7",
    );
  }, [theme]);

  useLayoutEffect(() => {
    const syncTheme = () => setTheme(readTheme());
    window.addEventListener("ig-theme-change", syncTheme);
    return () => window.removeEventListener("ig-theme-change", syncTheme);
  }, []);

  const toggleTheme = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const rect = event.currentTarget.getBoundingClientRect();

    root.style.setProperty("--theme-x", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--theme-y", `${rect.top + rect.height / 2}px`);

    const apply = () => {
      setTheme(next);
      root.dataset.theme = next;
      try {
        localStorage.setItem("ig-theme", next);
      } catch {
        // The theme still applies when local storage is unavailable.
      }
      window.dispatchEvent(new Event("ig-theme-change"));
    };

    const transitionDocument = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (transitionDocument.startViewTransition && !reduceMotion) {
      transitionDocument.startViewTransition(apply);
      return;
    }

    apply();
  }, [theme]);

  return { theme, toggleTheme };
}
