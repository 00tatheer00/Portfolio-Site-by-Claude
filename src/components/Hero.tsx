"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";
import { PROFILE } from "@/lib/data";


export function useClock(withSeconds = false) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", ...(withSeconds ? { second: "2-digit" } : {}) }));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, [withSeconds]);
  return t;
}

/** Real WebGL only where it is cheap: desktop-size screens with a hardware GPU and no data saver. */
function canRun3d() {
  if (innerWidth < 900 || matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 4) || (navigator.hardwareConcurrency || 8) < 4) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const r = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(r);
  } catch { return false; }
}

export default function Hero() {
  const { loaded } = useApp();
  const root = useRef<HTMLElement>(null);
  const [img, setImg] = useState(true);
  const time = useClock();

  // Play the intro only if the loader is still covering the hero when JS arrives.
  // On slow devices / repeat visits the hero is simply shown: nothing waits on JS.
  const intro = useRef(false);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const covered = !document.documentElement.classList.contains("ld-done");
    intro.current = covered;
    if (!covered) return;
    gsap.set(".hero-name .ch", { yPercent: 100 });
    gsap.set(".hero-up", { opacity: 0 });
    gsap.set(".photo", { scale: 0.85, rotation: -14 });
  }, { scope: root });

  // Mount the WebGL sphere only once the page is visible and the browser is idle.
  // three.js is only downloaded at all on capable devices (manual import => no preload on phones).
  const [Blob3d, setBlob3d] = useState<React.ComponentType | null>(null);
  useEffect(() => {
    if (!loaded || !canRun3d()) return;
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
    const go = () => import("./Blob").then((m) => setBlob3d(() => m.default));
    const id = ric ? ric(go, { timeout: 1500 }) : window.setTimeout(go, 400);
    return () => { if (!ric) clearTimeout(id); };
  }, [loaded]);

  useGSAP(() => {
    if (!loaded || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (intro.current) {
      const tl = gsap.timeline();
      tl.to(".hero-name .ch", { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.035 })
        .to(".hero-up", { opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.04, clearProps: "opacity" }, 0.1)
        .to(".photo", { scale: 1, rotation: -6, duration: 1, ease: "back.out(1.6)", clearProps: "transform" }, 0.25);
    }

    const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero-name", { yPercent: 30, ease: "none", scrollTrigger: st });
    gsap.to(".photo-parallax", { yPercent: -60, ease: "none", scrollTrigger: st });
  }, { scope: root, dependencies: [loaded] });

  return (
    <header className="hero" id="top" ref={root} data-theme-section="light">
      <div className="wrap" style={{ width: "100%", flex: 1, display: "flex", flexDirection: "column" }}>
        <div className="hero-top">
          <div>
            <p className="hero-intro hero-up" style={{ margin: 0 }}>
              <strong>Educationist of the Year 2026</strong> · Software Engineer &amp; Technology Educator building scalable systems and mentoring 2,000+ developers.
            </p>
            <div className="hero-cta hero-up">
              <a className="btn btn-blue" href="#hire" data-magnetic>Hire me <span aria-hidden>→</span></a>
              <a className="btn btn-line" href={PROFILE.links.whatsapp} target="_blank" rel="noopener noreferrer" data-magnetic>WhatsApp</a>
            </div>
          </div>
          <div className="hero-up mono mute" style={{ lineHeight: 1.8 }}>
            Currently<br /><span style={{ color: "var(--fg)" }}>Founder &amp; CEO @ Tech4Edges®</span><br /><span style={{ color: "var(--fg)" }}>MD @ EEST · Lecturer @ UoP</span>
          </div>
          <div className="hero-meta hero-up mono">
            <span className="mute">Based in</span><span>Peshawar, PK · {time}</span>
          </div>
        </div>

        <div className="hero-stage">
          {Blob3d ? <Blob3d /> : <div className="blob blob-css" aria-hidden><i /></div>}
          <div className="photo-parallax">
            <div className="photo" data-cursor="hi!">
              {img ? (
                <Image src="/tatheer.webp" width={600} height={800} alt="Portrait of S. Tatheer Hussain, Educationist of the Year 2026, software engineer and technology educator" priority fetchPriority="high" sizes="(max-width:900px) 45vw, 280px" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} onError={() => setImg(false)} />
              ) : <div className="mono-fallback">ST</div>}
              <span className="photo-tag">👋 That&apos;s me</span>
            </div>
          </div>
          <div className="hero-chips">
            <span className="chip-float hero-up"><i style={{ background: "var(--sun)" }} />Educationist of the Year 2026</span>
            <span className="chip-float hero-up"><i style={{ background: "var(--blue)" }} />2,000+ students mentored</span>
            <span className="chip-float hero-up"><i style={{ background: "var(--mint)" }} />Founder &amp; CEO · Tech4Edges®</span>
          </div>
        </div>

        <div className="hero-namerow">
          <div style={{ overflow: "hidden" }}>
            <h1 className="hero-name">
              <span className="sr-only">S. Tatheer Hussain — Educationist of the Year 2026, Software Engineer, Technology Educator, Founder and CEO of Tech4Edges</span>
              <span aria-hidden>{[..."TATHEER"].map((c, i) => <span className="ch" key={i}>{c}</span>)}</span>
            </h1>
          </div>
          <div className="hero-aside" aria-hidden>
            <span className="split-line"><span className="ch">S.</span></span>
            <span className="split-line"><span className="ch">HUSSAIN</span></span>
          </div>
        </div>
        <div className="hero-bottom mono hero-up">
          <span>S. Tatheer Hussain ©2026</span>
          <span className="scroll-cue"><i />Scroll to explore</span>
          <span>Engineer · Educator · Entrepreneur</span>
        </div>
      </div>
    </header>
  );
}
