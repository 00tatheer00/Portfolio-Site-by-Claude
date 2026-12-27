"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./Providers";
import { useClock } from "./Hero";
import { CERTS, EXPERIENCE, PRIMARY_AWARD, PROFILE, RESEARCH, SERVICES, STACK } from "@/lib/data";
import { SITE } from "@/lib/site";

/* ---------- helpers ---------- */
export function Reveal({ lines, className = "h2" }: { lines: React.ReactNode[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(ref.current!.querySelectorAll(".split-line > span"), {
      yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
    });
  }, { scope: ref });
  return <h2 className={className} ref={ref}>{lines.map((l, i) => <span className="split-line" key={i}><span>{l}</span></span>)}</h2>;
}
const Label = ({ children }: { children: React.ReactNode }) => <span className="label"><i />{children}</span>;

/* ---------- Award Spotlight (immediately after Hero) ---------- */
export function AwardSpotlight() {
  return (
    <section className="sec award-sec" id="award-2026" data-theme-section="light" aria-labelledby="award-2026-h">
      <div className="wrap">
        <div className="award-card">
          <div className="award-copy">
            <Label>{PRIMARY_AWARD.event}</Label>
            <h2 className="h2 award-h" id="award-2026-h">
              {PRIMARY_AWARD.title.split(" 2026")[0]} <span className="blue">2026.</span>
            </h2>
            <p className="award-lead">{PRIMARY_AWARD.summary}</p>
            <div className="award-meta mono mute">
              <span>Recipient: {PRIMARY_AWARD.recipient}</span>
              <span>Organization: {PRIMARY_AWARD.organization}</span>
            </div>
            <div className="award-actions">
              <Link href={PRIMARY_AWARD.slug} className="btn btn-blue">Read award details <span aria-hidden>→</span></Link>
              {PRIMARY_AWARD.verificationUrl && (
                <a href={PRIMARY_AWARD.verificationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Official verification ↗
                </a>
              )}
            </div>
          </div>
          <div className="award-media">
            {PRIMARY_AWARD.stageImage ? (
              <Image
                src={PRIMARY_AWARD.stageImage}
                alt={PRIMARY_AWARD.stageImageAlt}
                width={1536}
                height={1024}
                sizes="(max-width: 900px) 100vw, 480px"
                className="award-img"
              />
            ) : PRIMARY_AWARD.image ? (
              <Image
                src={PRIMARY_AWARD.image}
                alt={PRIMARY_AWARD.imageAlt}
                width={1536}
                height={1024}
                sizes="(max-width: 900px) 100vw, 480px"
                className="award-img"
              />
            ) : (
              <div className="award-plaque" role="img" aria-label={`${PRIMARY_AWARD.title} — ${PRIMARY_AWARD.event}`}>
                <span className="mono">{PRIMARY_AWARD.event}</span>
                <strong>{PRIMARY_AWARD.title}</strong>
                <span>{PRIMARY_AWARD.recipient} · {PRIMARY_AWARD.year}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const { lenis } = useApp();
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const st = ScrollTrigger.create({ onUpdate: (s) => setHide(s.direction === 1 && s.scroll() > 300) });
    return () => st.kill();
  }, []);
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); lenis.current?.scrollTo(h, { duration: 1.8 }); };
  const links: [string, string][] = [["Work", "#services"], ["Journey", "#journey"], ["Impact", "#impact"], ["Stack", "#stack"], ["FAQ", "#faq"], ["Contact", "#hire"]];
  return (
    <nav className={`nav ${hide ? "hide" : ""}`}>
      <div className="wrap">
        <a href="#top" className="brand" onClick={(e) => go(e, "#top")}><i aria-hidden>ST</i><span>Tatheer</span></a>
        <div className="nav-pill">
          {links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}><span>{l}</span><span>{l}</span></a>)}
        </div>
        <a className="status" href="#hire" onClick={(e) => go(e, "#hire")} data-magnetic><b />Available for work</a>
      </div>
    </nav>
  );
}

/* ---------- Statement ---------- */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".statement .w", {
      yPercent: 60, opacity: 0, rotate: 4, duration: 0.9, ease: "expo.out", stagger: 0.02,
      scrollTrigger: { trigger: ".statement", start: "top 92%", once: true },
    });
    gsap.from(".statement .pill", { scale: 0, duration: 0.85, ease: "back.out(2.5)", stagger: 0.1, scrollTrigger: { trigger: ".statement", start: "top 88%", once: true } });
  }, { scope: ref });
  const W = (s: string) => s.split(" ").map((w, i) => <span className="w" key={s + i}>{w}&nbsp;</span>);
  return (
    <section className="sec" id="about" ref={ref} data-theme-section="light">
      <div className="wrap">
        <Label>About</Label>
        <p className="statement">
          {W("I'm S. Tatheer Hussain, a")} <span className="pill b">⌘ engineer</span> {W("leading Tech4Edges® and an")} <span className="pill l">✦ educator</span>{" "}
          {W("at EEST who has mentored")} <span className="pill s">2,000+</span> {W("developers. I believe the best engineers teach, and the best teachers")} <span className="pill k">still ship.</span>
        </p>
        <div className="statement-foot">
          <span className="mono mute">(Since 2020) · <Link href="/about" className="blue" style={{ textDecoration: "underline" }}>Full biography →</Link></span>
          <p className="mute">Founder &amp; CEO of Tech4Edges®, Managing Director of Emerging Edge School of Technology (EEST), Tech Manager at Peaks &amp; Plans, and Visiting Lecturer at the University of Peshawar. Named Educationist of the Year 2026 at Connected Pakistan Awards (CPCX 2026).</p>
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
            <div className="svc" key={s.n} onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)} data-cursor="explore">
              <div className="svc-fill" />
              <button type="button" className="svc-row" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span className="svc-n">({s.n})</span>
                <h3 className="svc-t">{s.t}</h3>
                <span className="svc-arrow" aria-hidden>→</span>
              </button>
              <div className={`collapse ${open === i ? "on" : ""}`}>
                <div className="svc-body" style={{ paddingLeft: 24, paddingRight: 24 }}>
                  <span />
                  <div style={{ paddingBottom: 36 }}>
                    <p>{s.d}</p>
                    <div className="svc-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </div>
              </div>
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
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".xp", { y: 40, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: ".xp-list", start: "top 92%", once: true } });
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
              <button key={f} type="button" className={filter === f ? "on" : ""} onClick={() => setFilter(f)} style={{ position: "relative", zIndex: 1 }}>
                {filter === f && <motion.span layoutId="xpf" className="pill-bg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                {f === "all" ? "Everything" : f === "build" ? "Engineering" : "Teaching"}
              </button>
            ))}
          </div>
        </div>
        <div className="xp-list">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((x) => (
              <motion.div layout="position" key={x.role} className="xp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                data-cursor={open === x.role ? "close" : "open"}>
                <button type="button" className="xp-row" aria-expanded={open === x.role} onClick={() => setOpen(open === x.role ? null : x.role)}>
                  <span className="xp-when">{x.when}</span>
                  <h3 className="xp-role">{x.role}</h3>
                  <span className="xp-org">{x.org}</span>
                  <span className={`xp-type ${x.live ? "live" : ""}`}><i style={{ background: x.live ? "#fff" : dot(x.t) }} />{x.live ? "Now" : x.t === "edu" ? "Degree" : x.t === "build" ? "Build" : "Teach"}</span>
                </button>
                <div className={`collapse ${open === x.role ? "on" : ""}`}>
                  <div className="xp-body"><span /><div><p>{x.d}</p><div className="tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div></div></div>
                </div>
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
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => { el.textContent = (+el.dataset.count!).toLocaleString(); });
      return;
    }
    gsap.from(".bx", { y: 60, opacity: 0, scale: 0.95, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: ".bento", start: "top 92%", once: true } });
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count!, duration: 2.2, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 92%", once: true }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(); }, onComplete: () => { el.textContent = (+el.dataset.count!).toLocaleString(); } });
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
            <div><div className="big"><span data-count="2000">0</span>+</div><p style={{ fontSize: 18, maxWidth: 460 }}>Full-stack developers trained at EEST, Saylani, NAVTTC, EncoderBytes and Arfa Karim Technology Incubator, plus undergraduates at the University of Peshawar.</p></div>
            <span className="deco" />
          </div>
          <Link href={PRIMARY_AWARD.slug} className="bx lilac c5">
            <div style={{ display: "flex", justifyContent: "space-between" }}><span className="mono">CPCX · 2026</span><span className="trophy" aria-hidden>🏆</span></div>
            <div><h3>{PRIMARY_AWARD.title}</h3><p>Connected Pakistan Awards →</p></div>
          </Link>
          <div className="bx c5 half" style={{ minHeight: 220 }}>
            <span className="mono">SMIT International · 2025</span>
            <h3>Best Teacher Appreciation Award</h3>
          </div>
          <div className="bx bone c4 half">
            <span className="mono">Speaker</span>
            <div><h3>4 universities</h3><p>University of Peshawar · Islamia College · UET · Agriculture University Peshawar</p></div>
          </div>
          <div className="bx sun c4 half">
            <span className="mono">Competition</span>
            <h3>Runner-Up, Speed Programming</h3>
          </div>
          <div className="bx c4 half">
            <span className="mono">Coding Night · SMIT</span>
            <h3>Hackathon Prize Winner</h3>
          </div>
          <div className="bx c6 half">
            <span className="mono">UET Peshawar</span>
            <h3>University Panelist</h3>
          </div>
          <div className="bx c6 half">
            <span className="mono">Academic</span>
            <h3>FSc Scholarship Recipient</h3>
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
    // only animate while on screen
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) loop(); });
    io.observe(ref.current!);
    return () => { cancelAnimationFrame(raf); st.kill(); io.disconnect(); };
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
              <h3>{n}</h3>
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
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".cert", { y: 40, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: ".cert-list", start: "top 92%", once: true } });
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
          <span className="mono" style={{ opacity: 0.9 }}>Have a project, a course or a crazy idea?</span>
          <h2 className="foot-big">Let&apos;s talk</h2>
          <div className="foot-row">
            <div style={{ display: "grid", gap: 20 }}>
              <button className="mail-btn" onClick={copy} data-cursor="copy">{PROFILE.email}<small>Copy</small></button>
              <div className="foot-links">
                <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href={PROFILE.links.youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                <a href={PROFILE.links.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
                <a href={PROFILE.links.linktree} target="_blank" rel="noopener noreferrer">Linktree ↗</a>
                <a href={PROFILE.links.projects} target="_blank" rel="noopener noreferrer">Projects ↗</a>
                <a href={PROFILE.links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
              </div>
            </div>
            <a className="talk" href={`mailto:${PROFILE.email}`} data-magnetic>Start a<br />project ↗</a>
          </div>
        </div>
        <div className="wrap">
          <nav className="foot-site mono" aria-label="Site">
            <Link href="/about">About</Link><Link href={PRIMARY_AWARD.slug}>Award 2026</Link><Link href="/contact">Contact</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms</Link><Link href="/privacy">Site Privacy</Link><a href="/llms.txt">llms.txt</a>
          </nav>
          <div className="foot-meta mono">
            <span>© 2026 {SITE.name}</span>
            <span>Peshawar · {time} PKT</span>
            <button type="button" className="mono" onClick={() => lenis.current?.scrollTo(0, { duration: 2.2 })}>Back to top ↑</button>
          </div>
        </div>
      </footer>
      <AnimatePresence>
        {copied && <motion.div className="toast" initial={{ y: 30, x: "-50%", opacity: 0 }} animate={{ y: 0, x: "-50%", opacity: 1 }} exit={{ y: 30, x: "-50%", opacity: 0 }}>Email copied ✓</motion.div>}
      </AnimatePresence>
    </div>
  );
}
