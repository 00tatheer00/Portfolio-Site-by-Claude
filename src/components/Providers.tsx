"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function setTheme(name: "light" | "dark") {
  if (document.body.dataset.theme === name) return;
  document.body.dataset.theme = name;
}

type Ctx = { loaded: boolean; setLoaded: (v: boolean) => void; lenis: React.RefObject<Lenis | null> };
const C = createContext<Ctx | null>(null);
export const useApp = () => useContext(C)!;

export default function Providers({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const l = new Lenis({ anchors: { offset: -20 }, duration: reduce ? 0 : 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    l.stop();
    return () => { gsap.ticker.remove(raf); l.destroy(); };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    lenis.current?.start();

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-section]"));
    let rafId = 0;
    const syncTheme = () => {
      rafId = 0;
      const mid = window.innerHeight * 0.5;
      for (const el of sections) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          setTheme((el.dataset.themeSection as "light" | "dark") || "light");
          return;
        }
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncTheme);
    };
    syncTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh, { once: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", refresh);
    };
  }, [loaded]);

  return <C.Provider value={{ loaded, setLoaded, lenis }}>{children}</C.Provider>;
}
