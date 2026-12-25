"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Ultramarine dot. [data-cursor="label"] grows it into a labelled bubble; links/buttons enlarge it.
 *  [data-magnetic] elements are pulled toward the pointer. */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const xTo = gsap.quickTo(el.current, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el.current, "y", { duration: 0.45, ease: "power3" });
    let state = "";
    const move = (e: PointerEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      const next = t ? t.dataset.cursor ?? "link" : "";
      if (next === state) return;
      state = next;
      const big = next && next !== "link";
      gsap.to(el.current, { scale: big ? 6 : next ? 2.6 : 1, opacity: next === "link" ? 0.35 : 1, backgroundColor: big ? "#0E0E11" : "#2B36F5", duration: 0.5, ease: "power3" });
      label.current!.textContent = big ? next : "";
      gsap.to(label.current, { opacity: big ? 1 : 0, scale: big ? 1 / 6 : 1, duration: 0.3 });
    };
    addEventListener("pointermove", move);

    const offs = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")).map((m) => {
      const mx = gsap.quickTo(m, "x", { duration: 0.8, ease: "elastic.out(1,0.3)" });
      const my = gsap.quickTo(m, "y", { duration: 0.8, ease: "elastic.out(1,0.3)" });
      const mm = (e: PointerEvent) => { const r = m.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.4); my((e.clientY - r.top - r.height / 2) * 0.4); };
      const ml = () => { mx(0); my(0); };
      m.addEventListener("pointermove", mm); m.addEventListener("pointerleave", ml);
      return () => { m.removeEventListener("pointermove", mm); m.removeEventListener("pointerleave", ml); };
    });
    return () => { removeEventListener("pointermove", move); offs.forEach((f) => f()); };
  }, []);

  return <div className="cursor" ref={el}><span ref={label} /></div>;
}
