"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
        onToggle: (s) => { if (s.isActive) document.body.dataset.theme = el.dataset.themeSection!; },
      }));
    ScrollTrigger.refresh();
    return () => triggers.forEach((t) => t.kill());
  }, [loaded]);

  return <C.Provider value={{ loaded, setLoaded, lenis }}>{children}</C.Provider>;
}
