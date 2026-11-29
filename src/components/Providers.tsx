"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const THEMES = {
  light: { "--bg": "#F3EFE7", "--fg": "#0E0E11", "--mute": "#6E6A63", "--line": "rgba(14,14,17,0.12)", "--card": "#FBF9F4" },
  dark: { "--bg": "#0E0E11", "--fg": "#F3EFE7", "--mute": "#8E8A82", "--line": "rgba(243,239,231,0.13)", "--card": "#18181D" },
};
/** Blend the page colours with GSAP: one tween on <body>, every element reads the variables,
 *  so the whole page fades together on every browser (no reliance on CSS @property support). */
function setTheme(name: "light" | "dark") {
  if (document.body.dataset.theme === name) return;
  document.body.dataset.theme = name;
  gsap.to(document.body, { ...THEMES[name], duration: 1.1, ease: "power2.inOut", overwrite: true });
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
    // Page background follows the section in the middle of the viewport
    const triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-section]")).map((el) =>
      ScrollTrigger.create({
        trigger: el, start: "top 50%", end: "bottom 50%",
        onToggle: (s) => { if (s.isActive) setTheme(el.dataset.themeSection as "light" | "dark"); },
      }));
    ScrollTrigger.refresh();
    return () => triggers.forEach((t) => t.kill());
  }, [loaded]);

  return <C.Provider value={{ loaded, setLoaded, lenis }}>{children}</C.Provider>;
}
