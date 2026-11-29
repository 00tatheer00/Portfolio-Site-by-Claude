"use client";
import { useEffect } from "react";
import { useApp } from "./Providers";

/** Intro loader driven entirely by CSS (see .loader in globals.css), so it starts with the
 *  server HTML, never waits on JavaScript and always finishes at ~1.4s. JS only signals the
 *  hero to animate in as the blue wipe leaves. Repeat visits in a session skip it entirely. */
export const LOADER_MS = 1100; // moment the hero may start revealing

export default function Loader() {
  const { setLoaded } = useApp();
  useEffect(() => {
    const skip = document.documentElement.classList.contains("no-loader") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = skip ? 0 : LOADER_MS - performance.now();
    if (left <= 0) { setLoaded(true); return; }
    const t = setTimeout(() => setLoaded(true), left);
    return () => clearTimeout(t);
  }, [setLoaded]);

  return (
    <div className="loader" aria-hidden>
      <div className="loader-bg" />
      <div className="loader-inner">
        <div className="loader-top mono"><span>S Tatheer Hussain</span><span>Portfolio ©2026</span></div>
        <div>
          <div className="loader-name">{[..."TATHEER"].map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.04}s` }}>{c}</span>)}</div>
          <div className="loader-row" style={{ marginTop: 18 }}>
            <div className="loader-pct" />
            <div className="mono">Engineer · Educator · Designer</div>
          </div>
        </div>
      </div>
      <div className="loader-bar" />
      <div className="loader-wipe" />
    </div>
  );
}
