"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Ring + dot cursor. Elements with [data-cursor="label"] expand the ring and show the label.
 *  Elements with [data-magnetic] get pulled toward the pointer. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(hover: none)").matches) return;
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    let state = "";

    const move = (e: PointerEvent) => {
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, input");
      const next = t ? t.dataset.cursor ?? "hover" : "";
      if (next === state) return;
      state = next;
      const big = next && next !== "hover";
      gsap.to(ring.current, { scale: big ? 2.6 : next ? 1.6 : 1, backgroundColor: big ? "#fff" : "rgba(255,255,255,0)", duration: 0.4, ease: "power3" });
      gsap.to(dot.current, { scale: next ? 0 : 1, duration: 0.3 });
      if (label.current) {
        label.current.textContent = big ? next : "";
        gsap.to(label.current, { opacity: big ? 1 : 0, duration: 0.3 });
      }
    };

    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = mags.map((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.35)" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.35)" });
      const mm = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.35);
        my((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const ml = () => { mx(0); my(0); };
      el.addEventListener("pointermove", mm);
      el.addEventListener("pointerleave", ml);
      return () => { el.removeEventListener("pointermove", mm); el.removeEventListener("pointerleave", ml); };
    });

    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); cleanups.forEach((c) => c()); };
  }, []);

  return (
    <>
      <div className="cur-ring" ref={ring}><span ref={label} /></div>
      <div className="cur-dot" ref={dot} />
    </>
  );
}
