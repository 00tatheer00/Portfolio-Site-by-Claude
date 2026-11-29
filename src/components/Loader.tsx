"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";

const ROLES = ["Software Engineer", "Educator", "System Designer", "Mentor"];

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const { setLoaded } = useApp();

  useGSAP(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const D = reduce ? 0.2 : 2.4;
    const pct = root.current!.querySelector(".loader-pct")!;
    const o = { v: 0 };
    const roles = gsap.utils.toArray<HTMLElement>(".loader-roles span");
    gsap.set(".loader-name span", { yPercent: 110 });
    gsap.set(roles, { yPercent: 110 });

    const tl = gsap.timeline({ onComplete: () => { if (root.current) root.current.style.display = "none"; } });
    tl.to(".loader-name span", { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.05 }, 0)
      .to(o, { v: 100, duration: D, ease: "power2.inOut", onUpdate: () => { pct.textContent = Math.round(o.v) + "%"; } }, 0.1)
      .to(".loader-bar", { scaleX: 1, duration: D, ease: "power2.inOut" }, 0.1);
    roles.forEach((r, i) => {
      const at = 0.1 + (i * D) / roles.length;
      tl.to(r, { yPercent: 0, duration: 0.3, ease: "power3.out" }, at);
      if (i < roles.length - 1) tl.to(r, { yPercent: -110, duration: 0.3, ease: "power3.in" }, at + D / roles.length - 0.05);
    });
    tl.to(".loader-name span", { yPercent: -110, duration: 0.6, ease: "power3.in", stagger: 0.03 }, ">")
      .to(".loader-wipe", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.2")
      .set(".loader-bg, .loader-inner", { autoAlpha: 0 })
      .add(() => setLoaded(true))
      .to(".loader-wipe", { yPercent: -200, duration: 0.9, ease: "expo.inOut" }, ">-0.05");
  }, { scope: root });

  return (
    <div className="loader" ref={root} aria-hidden>
      <div className="loader-bg" />
      <div className="loader-inner">
        <div className="loader-top mono"><span>S Tatheer Hussain</span><span>Portfolio ©2026</span></div>
        <div>
          <div className="loader-name">{[..."TATHEER"].map((c, i) => <span key={i}>{c}</span>)}</div>
          <div className="loader-row" style={{ marginTop: 18 }}>
            <div className="loader-pct">0%</div>
            <div className="loader-roles mono">{ROLES.map((r) => <span key={r}>{r}</span>)}</div>
          </div>
        </div>
      </div>
      <div className="loader-bar" />
      <div className="loader-wipe" style={{ transform: "translateY(100%)" }} />
    </div>
  );
}
