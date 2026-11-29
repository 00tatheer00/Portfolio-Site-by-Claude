"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";
import { PROFILE } from "@/lib/data";

const Blob = dynamic(() => import("./Blob"), { ssr: false });

export function useClock(withSeconds = false) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", ...(withSeconds ? { second: "2-digit" } : {}) }));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, [withSeconds]);
  return t;
}

export default function Hero() {
  const { loaded } = useApp();
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const [img, setImg] = useState(true);
  const time = useClock();

  // Fit "TATHEER" exactly to the container width
  useLayoutEffect(() => {
    const fit = () => {
      const h = name.current!; const w = h.parentElement!.parentElement!.clientWidth;
      h.style.fontSize = "100px";
      // full width, but never taller than ~38% of the viewport
      const byW = (100 * w) / h.getBoundingClientRect().width;
      const byH = (innerHeight * 0.38) / 0.8;
      h.style.fontSize = Math.min(byW, byH) + "px";
      // Surname fills whatever width is left
      const aside = h.parentElement!.nextElementSibling as HTMLElement | null;
      const word = aside?.querySelector<HTMLElement>(".split-line:last-child > span");
      if (aside && word && getComputedStyle(aside).display !== "none") {
        aside.style.fontSize = "100px";
        const free = w - h.getBoundingClientRect().width - 32;
        aside.style.fontSize = Math.max(0, (100 * free) / word.getBoundingClientRect().width) + "px";
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useGSAP(() => {
    gsap.set(".hero-name .ch", { yPercent: 100 });
    gsap.set(".hero-up", { y: 40, opacity: 0 });
    gsap.set(".photo", { scale: 0, rotate: -30 });
    gsap.set(".blob", { scale: 0.4, opacity: 0 });
  }, { scope: root });

  useGSAP(() => {
    if (!loaded) return;
    const tl = gsap.timeline({ delay: 0.35 });
    tl.to(".hero-name .ch", { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.06 })
      .to(".blob", { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out" }, 0.1)
      .to(".hero-up", { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.07 }, 0.3)
      .to(".photo", { scale: 1, rotate: 0, duration: 1.4, ease: "elastic.out(1,0.7)", clearProps: "rotate" }, 0.6);

    const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero-name", { yPercent: 30, ease: "none", scrollTrigger: st });
    gsap.to(".blob", { yPercent: -25, scale: 0.85, ease: "none", scrollTrigger: st });
    gsap.to(".photo", { yPercent: -60, ease: "none", scrollTrigger: st });
  }, { scope: root, dependencies: [loaded] });

  return (
    <header className="hero" id="top" ref={root} data-theme-section="light">
      <div className="wrap" style={{ width: "100%", flex: 1, display: "flex", flexDirection: "column" }}>
        <div className="hero-top">
          <p className="hero-intro hero-up" style={{ margin: 0 }}>
            <strong>Software engineer &amp; educator</strong> building scalable systems by day and training the next generation of developers by night.
          </p>
          <div className="hero-up mono mute" style={{ lineHeight: 1.8 }}>
            Currently<br /><span style={{ color: "var(--fg)" }}>Senior Developer @ Tech4Edges</span><br /><span style={{ color: "var(--fg)" }}>Lecturer @ University of Peshawar</span>
          </div>
          <div className="hero-meta hero-up mono">
            <span className="mute">Based in</span><span>Peshawar, PK · {time}</span>
          </div>
        </div>

        <div className="hero-stage">
          <Blob />
          <div className="photo" data-cursor="hi!">
            {img ? (
              <Image src={PROFILE.photo} alt={PROFILE.name} fill priority sizes="(max-width:900px) 45vw, 280px" style={{ objectFit: "cover", objectPosition: "50% 20%" }} onError={() => setImg(false)} />
            ) : <div className="mono-fallback">ST</div>}
            <span className="photo-tag">👋 That&apos;s me</span>
          </div>
          <div className="hero-chips">
            <span className="chip-float hero-up"><i style={{ background: "var(--blue)" }} />2,000+ students mentored</span>
            <span className="chip-float hero-up"><i style={{ background: "var(--sun)" }} />Best Teacher Award 2025</span>
            <span className="chip-float hero-up"><i style={{ background: "var(--mint)" }} />5+ years shipping</span>
          </div>
        </div>

        <div className="hero-namerow">
          <div style={{ overflow: "hidden" }}>
            <h1 className="hero-name" ref={name} aria-label={PROFILE.name}>
              {[..."TATHEER"].map((c, i) => <span className="ch" key={i}>{c}</span>)}
            </h1>
          </div>
          <div className="hero-aside">
            <span className="split-line"><span className="ch">S.</span></span>
            <span className="split-line"><span className="ch">HUSSAIN</span></span>
          </div>
        </div>
        <div className="hero-bottom mono hero-up">
          <span>S Tatheer Hussain ©2026</span>
          <span className="scroll-cue"><i />Scroll to explore</span>
          <span>Engineer · Educator · Designer</span>
        </div>
      </div>
    </header>
  );
}
