"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";

const WORDS = ["Engineer", "Educator", "Architect", "Mentor", "Builder", "Tatheer."];
const LOG = ["mounting /tatheer", "resolving: engineer + educator", "linking 2,000+ students", "compiling 5 years", "ready"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const { setLoaded } = useApp();

  useGSAP(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = root.current!.querySelector(".pre-count")!;
    const words = gsap.utils.toArray<HTMLElement>(".pre-words span");
    const logs = gsap.utils.toArray<HTMLElement>(".pre-log div");
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        if (root.current) root.current.style.display = "none";
      },
    });
    gsap.set(words, { yPercent: 110 });
    gsap.set(logs, { opacity: 0 });

    const D = reduce ? 0.3 : 2.6;
    tl.to(obj, {
      v: 100, duration: D, ease: "power3.inOut",
      onUpdate: () => { count.textContent = String(Math.round(obj.v)).padStart(3, "0"); },
    }, 0)
      .to(".pre-bar", { scaleX: 1, duration: D, ease: "power3.inOut" }, 0);
    words.forEach((w, i) => {
      const at = (i / words.length) * D;
      tl.to(w, { yPercent: 0, duration: 0.35, ease: "power3.out" }, at);
      if (i < words.length - 1) tl.to(w, { yPercent: -110, duration: 0.35, ease: "power3.in" }, at + D / words.length - 0.05);
    });
    logs.forEach((l, i) => tl.to(l, { opacity: 1, duration: 0.15 }, (i / logs.length) * D));

    tl.to(".pre-inner", { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" }, ">+0.15")
      .add(() => setLoaded(true), "-=0.1")
      .to(".pre-panel.top", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<")
      .to(".pre-panel.bot", { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, "<");
  }, { scope: root });

  return (
    <div className="pre" ref={root}>
      <div className="pre-panel top" />
      <div className="pre-panel bot" />
      <div className="pre-inner">
        <div className="pre-head">
          <span>S TATHEER HUSSAIN</span>
          <span>PORTFOLIO / 2026</span>
        </div>
        <div className="pre-words">
          {WORDS.map((w) => <span key={w} style={{ position: "absolute" }}>{w}</span>)}
        </div>
        <div className="pre-foot">
          <div className="pre-count">000</div>
          <div className="pre-log">
            {LOG.map((l, i) => <div key={l}>{i === LOG.length - 1 ? <b>&gt; {l}.</b> : <>&gt; {l}</>}</div>)}
          </div>
        </div>
        <div className="pre-bar" />
      </div>
    </div>
  );
}
