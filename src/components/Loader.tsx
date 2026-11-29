"use client";
import { useEffect } from "react";
import { useApp } from "./Providers";

/** 4-second intro loader driven entirely by CSS (see .loader in globals.css): it starts with the
 *  server HTML and never waits on JavaScript. JS only tells the hero to animate in as the
 *  blue wipe starts leaving (~3.45s). */
export const LOADER_MS = 3450;
const ROLES = ["Software Engineer", "Educator", "System Designer", "Mentor"];

export default function Loader() {
  const { setLoaded } = useApp();
  useEffect(() => {
    const skip = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
          <div className="loader-name">{[..."TATHEER"].map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.06}s, ${2.95 + i * 0.03}s` }}>{c}</span>)}</div>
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
