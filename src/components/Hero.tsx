"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./Providers";
import { PROFILE, ROTATE } from "@/lib/data";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const chars = (s: string) => [...s].map((c, i) => <span className="char" key={i}>{c === " " ? " " : c}</span>);

export default function Hero() {
  const { mode, setMode, loaded } = useApp();
  const root = useRef<HTMLElement>(null);
  const [ri, setRi] = useState(0);
  const [time, setTime] = useState("");
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setRi((i) => i + 1), 3000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }));
    t();
    const id = setInterval(t, 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(() => {
    gsap.set(".hero-name .char", { yPercent: 115, rotate: 8 });
    gsap.set(".portrait", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)" });
    gsap.set(".portrait img", { scale: 1.4 });
    gsap.set(".hero-fade", { opacity: 0, y: 24 });
  }, { scope: root });

  useGSAP(() => {
    if (!loaded) return;
    const tl = gsap.timeline({ delay: 0.25 });
    tl.to(".hero-name .char", { yPercent: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: 0.035 })
      .to(".portrait", { clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)", duration: 1.5, ease: "expo.inOut" }, 0)
      .to(".portrait img", { scale: 1, duration: 1.8, ease: "expo.out" }, 0.3)
      .to(".hero-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.6);

    // Scroll: name drifts and portrait parallaxes as the hero leaves
    gsap.to(".hero-name", { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".portrait img", { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  }, { scope: root, dependencies: [loaded] });

  const color = mode === "build" ? "#c6ff3d" : "#ff7a45";
  const words = ROTATE[mode];

  return (
    <header className="hero" id="top" ref={root}>
      <HeroCanvas color={color} />
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-tag hero-fade">
              <span className="pulse" /> {PROFILE.location} · {time} PKT · Open to collaborations
            </div>
            <h1 className="hero-name" aria-label={PROFILE.name}>
              <span className="line"><span className="char s">S</span>{chars(PROFILE.first)}</span>
              <span className="line it">{chars(PROFILE.last)}</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-rot hero-fade" style={{ margin: 0 }}>
                I <span className="slot">
                  <AnimatePresence mode="wait">
                    <motion.em key={mode + ri} initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "-110%" }} transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}>
                      {words[ri % words.length]}
                    </motion.em>
                  </AnimatePresence>
                </span>
                <br />{mode === "build" ? "Senior Software Developer @ Tech4Edges." : "Visiting Lecturer @ University of Peshawar."}
              </p>
              <div className="hero-fade">
                <div className="mode" role="tablist" aria-label="View mode">
                  <motion.span className="mode-pill" animate={{ x: mode === "build" ? "0%" : "100%" }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  <button className={mode === "build" ? "on" : ""} onClick={() => setMode("build")} role="tab" aria-selected={mode === "build"}>⌘ Engineer</button>
                  <button className={mode === "teach" ? "on" : ""} onClick={() => setMode("teach")} role="tab" aria-selected={mode === "teach"}>✦ Educator</button>
                </div>
                <div className="mode-hint">two minds, one person. flip it.</div>
              </div>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div className="portrait" data-cursor="hello">
              {imgOk ? (
                <Image src={PROFILE.photo} alt={PROFILE.name} fill priority sizes="(max-width:760px) 62vw, 26vw" onError={() => setImgOk(false)} style={{ objectFit: "cover" }} />
              ) : (
                <div className="portrait-fallback">ST</div>
              )}
            </div>
            <div className="portrait-badge hero-fade" aria-hidden>
              <svg viewBox="0 0 120 120">
                <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
                <text><textPath href="#circ">ENGINEER ✦ EDUCATOR ✦ DESIGNER ✦ </textPath></text>
              </svg>
              <i />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
