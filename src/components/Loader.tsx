"use client";
import { useEffect } from "react";
import { useApp } from "./Providers";

/** Intro loader: CSS animation that starts with the server HTML; exits when the inline gate script
 *  (layout.tsx) marks the page ready. This component only cues the hero reveal. */
const ROLES = ["Software Engineer", "Educator", "System Designer", "Mentor"];

export default function Loader() {
  const { setLoaded } = useApp();
  useEffect(() => {
    // Older Safari/Firefox can't animate the CSS counter (@property): count in JS instead.
    let raf = 0;
    const pct = document.querySelector<HTMLElement>(".loader-pct");
    if (pct && !("registerProperty" in CSS)) {
      pct.classList.add("js");
      const tick = () => {
        const t = Math.min(1, Math.max(0, (performance.now() - 100) / 2900));
        pct.textContent = Math.round((1 - Math.pow(1 - t, 2)) * 100) + "%";
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      tick();
    }
    // The inline <head> script adds html.ld-done when fonts + photo are ready (min ~3s).
    // Start the hero reveal as the blue wipe begins to leave.
    const d = document.documentElement;
    let t = 0;
    const reveal = () => { t = window.setTimeout(() => setLoaded(true), 450); };
    let mo: MutationObserver | null = null;
    if (d.classList.contains("ld-done")) reveal();
    else {
      mo = new MutationObserver(() => { if (d.classList.contains("ld-done")) { mo?.disconnect(); reveal(); } });
      mo.observe(d, { attributes: true, attributeFilter: ["class"] });
    }
    return () => { mo?.disconnect(); clearTimeout(t); cancelAnimationFrame(raf); };
  }, [setLoaded]);

  return (
    <div className="loader" aria-hidden>
      <div className="loader-bg" />
      <div className="loader-inner">
        <div className="loader-top mono"><span>S Tatheer Hussain</span><span>Portfolio ©2026</span></div>
        <div>
          <div className="loader-name">{[..."TATHEER"].map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}</div>
          <div className="loader-row" style={{ marginTop: 18 }}>
            <div className="loader-pct" />
            <div className="loader-roles mono">
              {ROLES.map((r, i) => <span key={r} style={{ animationDelay: `${0.2 + i * 0.7}s` }}>{r}</span>)}
            </div>
          </div>
        </div>
      </div>
      <div className="loader-bar" />
      <div className="loader-wipe" />
    </div>
  );
}
