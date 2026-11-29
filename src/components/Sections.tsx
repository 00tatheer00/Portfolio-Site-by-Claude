"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CERTS, EXPERIENCE, RESEARCH, STACK, WINS } from "@/lib/data";

/* Reusable: split a heading into masked lines and reveal on scroll */
export function RevealH2({ lines }: { lines: React.ReactNode[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.from(ref.current!.querySelectorAll(".line > span"), {
      yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.1,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  }, { scope: ref });
  return <h2 className="h2" ref={ref}>{lines.map((l, i) => <span className="line" key={i}><span>{l}</span></span>)}</h2>;
}

/* ---------- Velocity marquee ---------- */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const items = track.current!;
    let x = 0, dir = -1, vel = 0, raf = 0;
    const st = ScrollTrigger.create({ onUpdate: (s) => { vel = s.getVelocity() / 300; dir = s.direction === 1 ? -1 : 1; } });
    const loop = () => {
      const half = items.scrollWidth / 2;
      x += (1 + Math.abs(vel)) * dir * 0.9;
      vel *= 0.92;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      items.style.transform = `translate3d(${x}px,0,0) skewX(${gsap.utils.clamp(-12, 12, -vel * dir * 2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); st.kill(); };
  }, []);
  const words = ["Software Engineer", "Educator", "System Designer", "Full-Stack", "Lecturer", "Mentor"];
  const row = <div>{words.flatMap((w, i) => [<span key={w}>{w}</span>, <span key={i + "s"} className="star">✦</span>])}</div>;
  return <div className="marq" aria-hidden><div className="marq-track" ref={track}>{row}{row}</div></div>;
}

/* ---------- Manifesto + stats ---------- */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const text = "I write code by day and teach it by night. Over five years I have shipped production systems, run technology for growing businesses, and stood in front of more than two thousand students who now write software for a living. I believe the best engineers are teachers, and the best teachers still ship.";
  const HL = new Set(["code", "teach", "shipped", "thousand", "teachers,", "ship."]);
  useGSAP(() => {
    gsap.to(".manifesto .word", {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: ".manifesto p", start: "top 80%", end: "bottom 45%", scrub: true },
    });
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const to = +el.dataset.count!, o = { v: 0 };
      gsap.to(o, { v: to, duration: 2.2, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(); } });
    });
    gsap.from(".stat", { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } });
  }, { scope: ref });
  return (
    <section className="sec manifesto" id="about" ref={ref}>
      <div className="wrap">
        <div className="eyebrow">01 / manifesto</div>
        <p>{text.split(" ").map((w, i) => <span key={i} className={`word ${HL.has(w) ? "hl" : ""}`}>{w}</span>)}</p>
        <div className="stats">
          {[[5, "+", "years building\n& teaching software"], [2000, "+", "students mentored\nin full-stack dev"], [8, "", "organisations\nthat trusted me"], [4, "", "universities where\nI've spoken"]].map(([n, s, l]) => (
            <div className="stat" key={String(l)}>
              <div className="n"><span data-count={n}>0</span>{s && <sup>{s}</sup>}</div>
              <div className="l" style={{ whiteSpace: "pre-line" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Journey: pinned horizontal scroll ---------- */
export function Journey() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const track = ref.current!.querySelector<HTMLElement>(".track")!;
      const dist = () => track.scrollWidth - window.innerWidth + 40;
      gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
      });
    });
    mm.add("(max-width: 900px)", () => {
      gsap.utils.toArray<HTMLElement>(".xcard").forEach((c) =>
        gsap.from(c, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } }));
    });
  }, { scope: ref });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7).toString(16).slice(0, 7);

  return (
    <section className="sec journey" id="journey" ref={ref} style={{ paddingTop: "clamp(80px,10vh,140px)" }}>
      <div className="wrap">
        <div className="journey-head">
          <div>
            <div className="eyebrow">02 / journey</div>
            <RevealH2 lines={[<>A career, <em>committed</em></>, "one push at a time."]} />
          </div>
          <div>
            <div className="cmd"><b>$</b> git log --graph --author=&quot;tatheer&quot;</div>
            <div className="legend"><span><i style={{ background: "var(--build)" }} />build</span><span><i style={{ background: "var(--teach)" }} />teach</span><span><i style={{ background: "var(--ink)" }} />learn</span></div>
          </div>
        </div>
        <div className="track">
          {EXPERIENCE.map((x, i) => (
            <article className="xcard" data-t={x.t} key={x.role} onPointerMove={onMove} data-cursor="drag">
              <div>
                <div className="meta">
                  <span className="hash">{hash(x.role)}</span><span>{x.when}</span>
                  {x.live && <span className="head">HEAD</span>}
                </div>
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3>{x.role}</h3>
                <div className="org">{x.org}</div>
                <p>{x.d}</p>
                <div className="chips">{x.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stack as architecture ---------- */
export function Stack() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".layer").forEach((l) => {
      gsap.from(l, { opacity: 0, y: 50, duration: 1, ease: "power3.out", scrollTrigger: { trigger: l, start: "top 88%" } });
      gsap.from(l.querySelectorAll(".sk"), { opacity: 0, y: 14, scale: 0.9, duration: 0.6, stagger: 0.04, ease: "back.out(2)", scrollTrigger: { trigger: l, start: "top 80%" } });
    });
  }, { scope: ref });
  return (
    <section className="sec" id="stack" ref={ref}>
      <div className="wrap">
        <div className="eyebrow">03 / system design</div>
        <RevealH2 lines={["My stack, drawn", <>as a <em>system.</em></>]} />
        <div className="arch">
          {STACK.map(([k, n, s], i) => (
            <div key={n}>
              {i > 0 && <div className="flow" />}
              <div className="layer">
                <div className="lh">{k}<b>{n}</b></div>
                <div className="lb">{s.map((x) => <span className="sk" key={x}>{x}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Wins: sticky stacking cards ---------- */
export function Wins() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".win");
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, {
        scale: 0.9 + i * 0.012, filter: "brightness(0.45)", ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
      });
    });
    gsap.utils.toArray<HTMLElement>(".cert").forEach((c, i) =>
      gsap.from(c, { opacity: 0, x: -40, duration: 0.9, delay: i * 0.04, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 92%" } }));
  }, { scope: ref });
  return (
    <section className="sec" id="wins" ref={ref}>
      <div className="wrap">
        <div className="eyebrow">04 / achievements unlocked</div>
        <RevealH2 lines={["Recognition &", <em key="r">receipts.</em>]} />
        <div className="stack-cards">
          {WINS.map((w, i) => (
            <div className={`win ${i === 0 ? "feature" : ""}`} key={w.h} style={{ top: `calc(12vh + ${i * 18}px)` }}>
              <div className="k"><span>{w.k}</span><span>{String(i + 1).padStart(2, "0")} / {String(WINS.length).padStart(2, "0")}</span></div>
              <div><h4>{w.h}</h4><div className="s">{w.s}</div></div>
            </div>
          ))}
        </div>
        <div className="certs">
          <div className="eyebrow" style={{ marginTop: 28 }}>certifications</div>
          {CERTS.map(([y, t, o]) => (
            <div className="cert" key={t}><span className="y">{y}</span><span className="t">{t}</span><span className="o">{o}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Research orbit ---------- */
export function Research() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const orb = ref.current!.querySelector<HTMLElement>(".orbit")!;
    const ps = Array.from(orb.querySelectorAll<HTMLElement>(".planet"));
    const radii = [0.17, 0.24, 0.31, 0.38, 0.45, 0.24, 0.38];
    const st = ps.map((el, i) => ({ el, r: radii[i], a: i * ((Math.PI * 2) / ps.length), s: 0.0018 + (i % 3) * 0.0008 }));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      const w = orb.offsetWidth;
      st.forEach((p) => {
        if (!reduce) p.a += p.s;
        p.el.style.transform = `translate(calc(-50% + ${Math.cos(p.a) * p.r * w}px), calc(-50% + ${Math.sin(p.a) * p.r * w}px))`;
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);
  useGSAP(() => {
    gsap.from(".ring", { scale: 0, opacity: 0, duration: 1.4, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".orbit", start: "top 80%" } });
    gsap.from(".rlist li", { opacity: 0, x: -30, stagger: 0.07, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".rlist", start: "top 85%" } });
  }, { scope: ref });
  return (
    <section className="sec" id="research" ref={ref}>
      <div className="wrap research">
        <div>
          <div className="eyebrow">05 / curiosity</div>
          <RevealH2 lines={["Where my mind", <em key="w">wanders.</em>]} />
          <ul className="rlist">{RESEARCH.map((r, i) => <li key={r}><span>0{i + 1}</span>{r}</li>)}</ul>
        </div>
        <div className="orbit">
          {[34, 48, 62, 76, 90].map((p) => <div className="ring" key={p} style={{ inset: `${50 - p / 2}%` }} />)}
          <div className="core" />
          <div className="core-l">research<br />interests</div>
          {RESEARCH.map((r) => <div className="planet" key={r}>{r}</div>)}
        </div>
      </div>
    </section>
  );
}
