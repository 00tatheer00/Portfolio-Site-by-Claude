"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./Providers";
import { useClock } from "./Hero";
import { CERTS, EXPERIENCE, PROFILE, RESEARCH, SERVICES, STACK } from "@/lib/data";

/* ---------- helpers ---------- */
export function Reveal({ lines, className = "h2" }: { lines: React.ReactNode[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.from(ref.current!.querySelectorAll(".split-line > span"), {
      yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.09,
      scrollTrigger: { trigger: ref.current, start: "top 88%" },
    });
  }, { scope: ref });
  return <h2 className={className} ref={ref}>{lines.map((l, i) => <span className="split-line" key={i}><span>{l}</span></span>)}</h2>;
}
const Label = ({ children }: { children: React.ReactNode }) => <span className="label"><i />{children}</span>;

/* ---------- Nav ---------- */
export function Nav() {
  const { lenis } = useApp();
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const st = ScrollTrigger.create({ onUpdate: (s) => setHide(s.direction === 1 && s.scroll() > 300) });
    return () => st.kill();
  }, []);
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); lenis.current?.scrollTo(h, { duration: 1.8 }); };
  const links: [string, string][] = [["Work", "#services"], ["Journey", "#journey"], ["Impact", "#impact"], ["Stack", "#stack"], ["Contact", "#contact"]];
  return (
    <nav className={`nav ${hide ? "hide" : ""}`}>
      <div className="wrap">
        <a href="#top" className="brand" onClick={(e) => go(e, "#top")}><i>ST</i>Tatheer</a>
        <div className="nav-pill">
          {links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}><span>{l}</span><span>{l}</span></a>)}
        </div>
        <a className="status" href="#contact" onClick={(e) => go(e, "#contact")} data-magnetic><b />Available for work</a>
      </div>
    </nav>
  );
}

/* ---------- Statement ---------- */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".statement .w", {
      yPercent: 60, opacity: 0, rotate: 4, duration: 1, ease: "expo.out", stagger: 0.025,
      scrollTrigger: { trigger: ".statement", start: "top 80%" },
    });
    gsap.from(".statement .pill", { scale: 0, duration: 0.9, ease: "back.out(2.5)", stagger: 0.12, scrollTrigger: { trigger: ".statement", start: "top 70%" } });
  }, { scope: ref });
  const W = (s: string) => s.split(" ").map((w, i) => <span className="w" key={s + i}>{w}&nbsp;</span>);
  return (
    <section className="sec" id="about" ref={ref} data-theme-section="light">
      <div className="wrap">
        <Label>About</Label>
        <p className="statement">
          {W("I'm Tatheer, a")} <span className="pill b">⌘ engineer</span> {W("who builds scalable web systems and an")} <span className="pill l">✦ educator</span>{" "}
          {W("who has helped")} <span className="pill s">2,000+</span> {W("people write their first real software. I believe the best engineers teach, and the best teachers")} <span className="pill k">still ship.</span>
        </p>
        <div className="statement-foot">
          <span className="mono mute">(Since 2020)</span>
          <p className="mute">Five years across startups, travel-tech, government programmes and university lecture halls. I design the system, write the code, then turn what I learned into a curriculum someone else can use.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
export function Services() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="sec" id="services" style={{ paddingTop: 0 }} data-theme-section="light">
      <div className="wrap">
        <Label>What I do</Label>
        <Reveal lines={[<>Four things,</>, <span className="soft" key="s">done properly.</span>]} />
        <div className="svc-list">
          {SERVICES.map((s, i) => (
            <div className="svc" key={s.n} onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)} onClick={() => setOpen(open === i ? null : i)} data-cursor="explore">
              <div className="svc-fill" />
              <div className="svc-row">
                <span className="svc-n">({s.n})</span>
                <span className="svc-t">{s.t}</span>
                <span className="svc-arrow">→</span>
              </div>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="svc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} style={{ overflow: "hidden", paddingLeft: 24, paddingRight: 24 }}>
                    <span />
                    <div style={{ paddingBottom: 36 }}>
                      <p>{s.d}</p>
                      <div className="svc-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */
export function Experience() {
  const [filter, setFilter] = useState<"all" | "build" | "teach">("all");
  const [open, setOpen] = useState<string | null>(EXPERIENCE[0].role);
  const list = EXPERIENCE.filter((x) => filter === "all" || x.t === filter || (filter === "teach" && x.t === "edu"));
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".xp", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: ".xp-list", start: "top 85%" } });
  }, { scope: ref });
  const dot = (t: string) => (t === "build" ? "var(--blue)" : t === "teach" ? "var(--sun)" : "var(--lilac)");
  return (
    <section className="sec" id="journey" ref={ref} data-theme-section="dark">
      <div className="wrap">
        <div className="xp-head">
          <div>
            <Label>Journey</Label>
            <Reveal lines={["Where I've", <span className="blue" key="b">built &amp; taught.</span>]} />
          </div>
          <div className="xp-filter">
            {(["all", "build", "teach"] as const).map((f) => (
              <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)} style={{ position: "relative", zIndex: 1 }}>
                {filter === f && <motion.span layoutId="xpf" className="pill-bg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                {f === "all" ? "Everything" : f === "build" ? "Engineering" : "Teaching"}
              </button>
            ))}
          </div>
        </div>
        <div className="xp-list">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((x) => (
              <motion.div layout key={x.role} className="xp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                onClick={() => setOpen(open === x.role ? null : x.role)} data-cursor={open === x.role ? "close" : "open"}>
                <div className="xp-row">
                  <span className="xp-when">{x.when}</span>
                  <span className="xp-role">{x.role}</span>
                  <span className="xp-org">{x.org}</span>
                  <span className={`xp-type ${x.live ? "live" : ""}`}><i style={{ background: x.live ? "#fff" : dot(x.t) }} />{x.live ? "Now" : x.t === "edu" ? "Degree" : x.t === "build" ? "Build" : "Teach"}</span>
                </div>
                <AnimatePresence initial={false}>
                  {open === x.role && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} style={{ overflow: "hidden" }}>
                      <div className="xp-body"><span /><div><p>{x.d}</p><div className="tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div></div></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Bento: impact & awards ---------- */
export function Impact() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".bx", { y: 80, opacity: 0, scale: 0.94, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: ".bento", start: "top 82%" } });
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count!, duration: 2.4, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(); }, onComplete: () => { el.textContent = (+el.dataset.count!).toLocaleString(); } });
    });
  }, { scope: ref });
  return (
    <section className="sec" id="impact" ref={ref} style={{ paddingTop: 0 }} data-theme-section="dark">
      <div className="wrap">
        <Label>Impact &amp; recognition</Label>
        <Reveal lines={["Numbers that", <span className="soft" key="s">mean people.</span>]} />
        <div className="bento">
          <div className="bx blue c7 r2" data-cursor="wow">
            <span className="mono">Students mentored</span>
            <div><div className="big"><span data-count="2000">0</span>+</div><p style={{ fontSize: 18, maxWidth: 460 }}>Full-stack developers trained at Saylani, NAVTTC, EncoderBytes and Arfa Karim Technology Incubator, plus undergraduates at the University of Peshawar.</p></div>
            <span className="deco" />
          </div>
          <div className="bx lilac c5">
            <div style={{ display: "flex", justifyContent: "space-between" }}><span className="mono">SMIT International · 2025</span><span className="trophy">🏆</span></div>
            <h4>Best Teacher Appreciation Award</h4>
          </div>
          <div className="bx c5 half" style={{ minHeight: 220 }}>
            <span className="mono">Experience</span>
            <div className="big" style={{ fontSize: "clamp(64px,7vw,120px)" }}><span data-count="5">0</span>+ yrs</div>
          </div>
          <div className="bx bone c4 half">
            <span className="mono">Speaker</span>
            <div><h4>4 universities</h4><p>University of Peshawar · Islamia College · UET · Agriculture University Peshawar</p></div>
          </div>
          <div className="bx sun c4 half">
            <span className="mono">Competition</span>
            <h4>Runner-Up, Speed Programming</h4>
          </div>
          <div className="bx c4 half">
            <span className="mono">Coding Night · SMIT</span>
            <h4>Hackathon Prize Winner</h4>
          </div>
          <div className="bx c6 half">
            <span className="mono">UET Peshawar</span>
            <h4>University Panelist</h4>
          </div>
          <div className="bx c6 half">
            <span className="mono">Academic</span>
            <h4>FSc Scholarship Recipient</h4>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stack ---------- */
function MarqRow({ items, dir }: { items: [string, string][]; dir: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let x = dir === 1 ? 0 : -1, vel = 0, raf = 0, half = 0;
    const st = ScrollTrigger.create({ onUpdate: (s) => { vel = s.getVelocity() / 250; } });
    const loop = () => {
      const el = ref.current!; half = half || el.scrollWidth / 2;
      if (x === -1) x = -half;
      x += (0.6 + Math.abs(vel)) * dir; vel *= 0.93;
      if (x <= -half) x += half; if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); st.kill(); };
  }, [dir]);
  const row = <div>{items.map(([t, c]) => <span className="tech" key={t}>{t}<small>{c}</small></span>)}</div>;
  return <div className="marq-row" ref={ref}>{row}{row}</div>;
}
export function Stack() {
  const all = STACK.flatMap(([, n, s]) => s.map((x) => [x, n] as [string, string]));
  const half = Math.ceil(all.length / 2);
  return (
    <section className="sec" id="stack" data-theme-section="light">
      <div className="wrap">
        <Label>Toolbox</Label>
        <Reveal lines={["The stack I", <span className="blue" key="b">build &amp; teach.</span>]} />
      </div>
      <div className="marq-wrap" aria-hidden>
        <MarqRow items={all.slice(0, half)} dir={-1} />
        <MarqRow items={all.slice(half)} dir={1} />
      </div>
      <div className="wrap">
        <div className="layers">
          {STACK.map(([k, n, s]) => (
            <div className="layer" key={n}>
              <span className="mono mute">{k}</span>
              <h5>{n}</h5>
              <ul>{s.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Credentials ---------- */
export function Credentials() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".cert", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: ".cert-list", start: "top 85%" } });
  }, { scope: ref });
  return (
    <section className="sec" id="credentials" ref={ref} style={{ paddingTop: 0 }} data-theme-section="light">
      <div className="wrap">
        <Label>Education &amp; certifications</Label>
        <Reveal lines={["Always", <span className="soft" key="s">still learning.</span>]} />
        <div className="creds" style={{ marginTop: 64 }}>
          <div className="edu-card">
            <div className="ring" />
            <span className="mono" style={{ position: "relative", opacity: 0.7 }}>2020 — 2024</span>
            <div style={{ position: "relative" }}>
              <h3>BS Computer Science</h3>
              <p style={{ opacity: 0.7, fontSize: 17, marginTop: 14 }}>University of Peshawar</p>
              <p style={{ opacity: 0.55, fontSize: 15, lineHeight: 1.6, marginTop: 18, maxWidth: 380 }}>Software Engineering, Data Structures, Algorithms, Database Systems and Object-Oriented Programming.</p>
            </div>
          </div>
          <div className="cert-list">
            {CERTS.map(([y, t, o]) => <div className="cert" key={t}><span className="y">{y}</span><span className="t">{t}</span><span className="o">{o}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Research ---------- */
export function Research() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".ri").forEach((el) =>
      ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 40%", toggleClass: "on" }));
  }, { scope: ref });
  return (
    <section className="sec" id="research" ref={ref} data-theme-section="dark">
      <div className="wrap research">
        <div className="research-sticky">
          <Label>Research interests</Label>
          <Reveal lines={["Where my", <span className="blue" key="b">curiosity</span>, "goes next."]} />
          <p className="mute" style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 440, marginTop: 28 }}>The questions I keep returning to, in the lab, in the classroom and in production.</p>
        </div>
        <div>{RESEARCH.map((r, i) => <div className="ri" key={r}><span className="n">0{i + 1}</span>{r}</div>)}</div>
      </div>
    </section>
  );
}

/* ---------- Footer / contact (sticky reveal) ---------- */
export function Footer() {
  const time = useClock(true);
  const [copied, setCopied] = useState(false);
  const { lenis } = useApp();
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); } catch {}
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="foot-clip" id="contact">
      <footer className="foot">
        <div className="wrap">
          <span className="mono" style={{ opacity: 0.7 }}>Have a project, a course or a crazy idea?</span>
          <h2 className="foot-big">Let&apos;s talk</h2>
          <div className="foot-row">
            <div style={{ display: "grid", gap: 20 }}>
              <button className="mail-btn" onClick={copy} data-cursor="copy">{PROFILE.email}<small>Copy</small></button>
              <div className="foot-links">
                <a href={PROFILE.links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
                <a href={PROFILE.links.github} target="_blank" rel="noopener">GitHub ↗</a>
                <a href={PROFILE.links.projects} target="_blank" rel="noopener">Projects ↗</a>
                <a href={PROFILE.links.whatsapp} target="_blank" rel="noopener">WhatsApp ↗</a>
              </div>
            </div>
            <a className="talk" href={`mailto:${PROFILE.email}`} data-magnetic>Start a<br />project ↗</a>
          </div>
        </div>
        <div className="wrap">
          <div className="foot-meta mono">
            <span>© 2026 S Tatheer Hussain</span>
            <span>Peshawar · {time} PKT</span>
            <button className="mono" onClick={() => lenis.current?.scrollTo(0, { duration: 2.2 })}>Back to top ↑</button>
          </div>
        </div>
      </footer>
      <AnimatePresence>
        {copied && <motion.div className="toast" initial={{ y: 30, x: "-50%", opacity: 0 }} animate={{ y: 0, x: "-50%", opacity: 1 }} exit={{ y: 30, x: "-50%", opacity: 0 }}>Email copied ✓</motion.div>}
      </AnimatePresence>
    </div>
  );
}
