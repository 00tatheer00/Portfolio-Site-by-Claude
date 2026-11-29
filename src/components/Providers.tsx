"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Mode } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

type Ctx = {
  mode: Mode;
  setMode: (m: Mode) => void;
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  lenis: React.RefObject<Lenis | null>;
};
const C = createContext<Ctx | null>(null);
export const useApp = () => useContext(C)!;

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("build");
  const [loaded, setLoaded] = useState(false);
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    document.body.dataset.mode = mode;
  }, [mode]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const l = new Lenis({ duration: reduce ? 0 : 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    l.stop();
    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
    };
  }, []);

  useEffect(() => {
    if (loaded) {
      lenis.current?.start();
      ScrollTrigger.refresh();
    }
  }, [loaded]);

  return <C.Provider value={{ mode, setMode, loaded, setLoaded, lenis }}>{children}</C.Provider>;
}
