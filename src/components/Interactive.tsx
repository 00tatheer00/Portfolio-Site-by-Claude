"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useApp } from "./Providers";
import { RevealH2 } from "./Sections";
import { CERTS, EXPERIENCE, PROFILE, STACK, WINS } from "@/lib/data";

/* ---------- Nav + scroll progress ---------- */
export function Nav({ onPalette }: { onPalette: () => void }) {
  const { lenis } = useApp();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const links: [string, string][] = [["about", "#about"], ["journey", "#journey"], ["stack", "#stack"], ["wins", "#wins"], ["shell", "#shell"], ["contact", "#contact"]];
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); lenis.current?.scrollTo(h, { duration: 1.6 }); };
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <nav className="nav">
        <div className="wrap">
          <a href="#top" className="logo" onClick={(e) => go(e, "#top")}>Tatheer<span style={{ fontStyle: "italic" }}>.</span></a>
          <div className="nav-links">
            {links.map(([l, h], i) => (
              <a key={h} href={h} onClick={(e) => go(e, h)}><span>0{i + 1} / {l}</span><span>0{i + 1} / {l}</span></a>
            ))}
          </div>
          <button className="kbd" onClick={onPalette} data-magnetic>⌘K · Menu</button>
        </div>
      </nav>
    </>
  );
}

/* ---------- Terminal ---------- */
type Line = { html: string; cls?: string };
export function Terminal() {
  const { mode, setMode } = useApp();
  const [lines, setLines] = useState<Line[]>([{ html: '<span class="m">tatheer.sh v2026 · type</span> <span class="p">help</span> <span class="m">to begin</span>' }]);
  const [val, setVal] = useState("");
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const out = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { out.current?.scrollTo({ top: out.current.scrollHeight }); }, [lines]);

  const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]!));
  const CMDS: Record<string, () => string | null> = {
    help: () => ["whoami", "experience", "skills", "students", "awards", "certs", "contact", "mode", "hire", "clear"].map((c) => `  <span class="p">${c}</span>`).join("\n"),
    whoami: () => `${PROFILE.name}: ${PROFILE.title}.\n5+ years shipping scalable web systems and teaching others to do the same.`,
    experience: () => EXPERIENCE.map((x) => `<span class="p">*</span> <span class="m">${x.when.padEnd(20)}</span> ${x.role} @ ${x.org}`).join("\n"),
    skills: () => STACK.map(([, n, s]) => `<span class="p">${n.padEnd(8)}</span> ${s.join(", ")}`).join("\n"),
    students: () => `<span class="p">2,000+</span> students mentored in MERN at Saylani Mass IT Training\n+ NAVTTC, EncoderBytes, Arfa Karim Technology Incubator cohorts\n+ undergraduates at University of Peshawar (IHS)`,
    awards: () => WINS.map((w) => `<span class="p">★</span> ${w.h} <span class="m">(${w.k})</span>`).join("\n"),
    certs: () => CERTS.map(([y, t, o]) => `<span class="m">${y}</span> ${t} <span class="m">· ${o}</span>`).join("\n"),
    contact: () => `email     <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>\nlinkedin  <a href="${PROFILE.links.linkedin}" target="_blank">in/tatheer-hussain</a>\ngithub    <a href="${PROFILE.links.github}" target="_blank">00tatheer00</a>\nprojects  <a href="${PROFILE.links.projects}" target="_blank">tatheer-projects.vercel.app</a>`,
    mode: () => { const m = mode === "build" ? "teach" : "build"; setMode(m); return `switched to <span class="p">${m === "build" ? "engineer" : "educator"}</span> mode ✦`; },
    hire: () => { setTimeout(() => (location.href = `mailto:${PROFILE.email}?subject=Let's work together`), 700); return "excellent decision. opening your mail client…"; },
    sudo: () => 'permission granted only to people who say hello first → <span class="p">contact</span>',
    ls: () => "about.md  experience/  skills.json  awards/  research/  contact.txt",
    clear: () => { setLines([]); return null; },
  };
  const run = (raw: string) => {
    const c = raw.trim(); if (!c) return;
    hist.current.push(c); hi.current = hist.current.length;
    const f = CMDS[c.toLowerCase().split(" ")[0]];
    const res = f ? f() : `command not found: ${esc(c)}. try <span class="p">help</span>`;
    if (res === null) return;
    setLines((l) => [...l, { html: `<span class="p">guest@tatheer ~ $</span> ${esc(c)}` }, { html: res }]);
  };

  return (
    <section className="sec" id="shell">
      <div className="wrap">
        <div className="eyebrow">06 / interactive shell</div>
        <RevealH2 lines={["Don't read about me.", <><em>Query</em> me.</>]} />
        <div className="term" onClick={() => input.current?.focus({ preventScroll: true })} data-cursor="type">
          <div className="tb"><i /><i /><i /><span>guest@tatheer.dev: ~</span></div>
          <div className="out" ref={out} data-lenis-prevent>
            {lines.map((l, i) => <div key={i} dangerouslySetInnerHTML={{ __html: l.html }} />)}
          </div>
          <div className="in">
            <label htmlFor="cli">guest@tatheer ~ $</label>
            <input id="cli" ref={input} value={val} autoComplete="off" spellCheck={false} onChange={(e) => setVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { run(val); setVal(""); }
                else if (e.key === "ArrowUp") { hi.current = Math.max(0, hi.current - 1); setVal(hist.current[hi.current] ?? ""); }
                else if (e.key === "ArrowDown") { hi.current = Math.min(hist.current.length, hi.current + 1); setVal(hist.current[hi.current] ?? ""); }
              }} />
          </div>
        </div>
        <div className="sugg">{["whoami", "experience", "skills", "students", "awards", "mode", "hire"].map((s) => <button key={s} onClick={() => run(s)}>{s}</button>)}</div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const { mode } = useApp();
  const ref = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");
  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);
  useGSAP(() => {
    gsap.from(".big .line > span", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".big", start: "top 85%" } });
    gsap.from(".cta", { scale: 0, rotate: -90, duration: 1.2, ease: "elastic.out(1,0.5)", scrollTrigger: { trigger: ".cta", start: "top 92%" } });
  }, { scope: ref });
  return (
    <>
      <section className="sec contact" id="contact" ref={ref}>
        <div className="wrap">
          <div className="eyebrow" style={{ justifyContent: "center" }}>07 / say hello</div>
          <a href={`mailto:${PROFILE.email}`} className="big" data-cursor="email">
            <span className="line" style={{ display: "block", overflow: "hidden" }}><span style={{ display: "inline-block" }}>Let&apos;s <em>{mode === "build" ? "build" : "teach"}</em></span></span>
            <span className="line" style={{ display: "block", overflow: "hidden" }}><span style={{ display: "inline-block" }}>{mode === "build" ? "something." : "together."}</span></span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="cta" data-magnetic>Start a project ↗</a>
          <a className="mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <div className="socials">
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener" data-magnetic>LinkedIn ↗</a>
            <a href={PROFILE.links.github} target="_blank" rel="noopener" data-magnetic>GitHub ↗</a>
            <a href={PROFILE.links.projects} target="_blank" rel="noopener" data-magnetic>Projects ↗</a>
            <a href={PROFILE.links.whatsapp} target="_blank" rel="noopener" data-magnetic>WhatsApp ↗</a>
          </div>
        </div>
      </section>
      <footer className="footer"><div className="wrap"><span>© {new Date().getFullYear()} {PROFILE.name}</span><span>Peshawar · {time} PKT</span><span>Press ⌘K / Ctrl+K anywhere</span></div></footer>
    </>
  );
}

/* ---------- Command palette ---------- */
export function Palette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { setMode, lenis } = useApp();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const go = (h: string) => lenis.current?.scrollTo(h, { duration: 1.6 });
  const ITEMS: [string, () => void, string][] = [
    ["About", () => go("#about"), "section"], ["Journey / experience", () => go("#journey"), "section"], ["Stack / system design", () => go("#stack"), "section"],
    ["Achievements", () => go("#wins"), "section"], ["Research interests", () => go("#research"), "section"], ["Interactive shell", () => go("#shell"), "section"], ["Contact", () => go("#contact"), "section"],
    ["Switch to Engineer mode", () => setMode("build"), "action"], ["Switch to Educator mode", () => setMode("teach"), "action"],
    ["Email Tatheer", () => (location.href = `mailto:${PROFILE.email}`), "action"],
    ["Open LinkedIn", () => window.open(PROFILE.links.linkedin), "link"], ["Open GitHub", () => window.open(PROFILE.links.github), "link"], ["Open Projects", () => window.open(PROFILE.links.projects), "link"],
  ];
  const list = ITEMS.filter((i) => i[0].toLowerCase().includes(q.toLowerCase()));
  const pick = (i: number) => { const it = list[i]; if (!it) return; setOpen(false); it[1](); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!open); }
      else if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open, setOpen]);
  useEffect(() => { if (open) { setQ(""); setSel(0); } }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="pal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <motion.div className="pal-box" initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 30 }}>
            <input autoFocus placeholder="Jump to… or type a command" value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, list.length)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(1, list.length)); }
                else if (e.key === "Enter") pick(sel);
              }} />
            <ul data-lenis-prevent>{list.map((it, i) => <li key={it[0]} className={i === sel ? "sel" : ""} onMouseEnter={() => setSel(i)} onClick={() => pick(i)}>{it[0]}<small>{it[2]}</small></li>)}</ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
