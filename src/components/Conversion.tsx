"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ, TRUSTED } from "@/lib/site";
import { PROFILE } from "@/lib/data";

/* ---------- Trusted by (social proof right under the hero) ---------- */
export function Trusted() {
  return (
    <section className="trusted" aria-label="Organisations Tatheer has worked with">
      <div className="wrap trusted-in">
        <span className="mono mute">Trusted by</span>
        <ul>{TRUSTED.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- FAQ (visible Q&A = rich results + answer-engine friendly) ---------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec" id="faq" data-theme-section="light" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div>
          <span className="label"><i />FAQ</span>
          <h2 className="h2" id="faq-h">Questions, <span className="soft">answered.</span></h2>
          <p className="mute" style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 420, marginTop: 24 }}>Everything people usually ask before working with me. Still curious? Send a message below.</p>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <div className={`faq-item ${open === i ? "on" : ""}`} key={f.q}>
              <h3>
                <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}<span className="faq-ic" aria-hidden>+</span>
                </button>
              </h3>
              {/* answers stay in the DOM so crawlers always read them */}
              <div id={`faq-${i}`} className="faq-a" role="region"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact form → WhatsApp / email, no backend needed ---------- */
const NEEDS = ["Web project", "Training / bootcamp", "University / talk", "Something else"];
const BUDGETS = ["< $500", "$500–2k", "$2k–5k", "$5k+", "Not sure"];

export function ContactForm() {
  const [need, setNeed] = useState(NEEDS[0]);
  const [budget, setBudget] = useState(BUDGETS[4]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const text = () =>
    `Hi Tatheer! I'm ${name.trim()}.\nI'm interested in: ${need}\nBudget: ${budget}\n\n${msg.trim()}\n\n(sent from tatheerii.com)`;
  const valid = () => {
    if (name.trim().length < 2) return setErr("Please add your name."), false;
    if (msg.trim().length < 10) return setErr("Tell me a little about it (10+ characters)."), false;
    setErr(""); return true;
  };
  const viaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(`${PROFILE.links.whatsapp}?text=${encodeURIComponent(text())}`, "_blank", "noopener");
  };
  const viaEmail = () => {
    if (!valid()) return;
    location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`${need}: ${name.trim()}`)}&body=${encodeURIComponent(text())}`;
  };

  return (
    <section className="sec contact-sec" id="hire" data-theme-section="light" aria-labelledby="hire-h">
      <div className="wrap contact-grid">
        <div>
          <span className="label"><i />Start a project</span>
          <h2 className="h2" id="hire-h">Tell me what <span className="blue">you need.</span></h2>
          <ul className="promise">
            <li><span><b>Reply within 24 hours</b>, usually much sooner</span></li>
            <li><span><b>Free 20-minute call</b> to scope your idea</span></li>
            <li><span><b>Remote worldwide</b> or on-site in Peshawar</span></li>
          </ul>
        </div>
        <form className="form" onSubmit={viaWhatsApp} noValidate
          /* WebMCP declarative tool: lets in-browser agents fill this form (the user still presses send) */
          {...({ toolname: "contact_tatheer_form", tooldescription: "Prepare an enquiry to S Tatheer Hussain (web project, training, talk). Fills the form and opens WhatsApp with the message; the user confirms sending." } as Record<string, string>)}>
          <fieldset>
            <legend className="mono mute">I&apos;m interested in</legend>
            <div className="opts">{NEEDS.map((n) => <button type="button" key={n} className={need === n ? "on" : ""} aria-pressed={need === n} onClick={() => setNeed(n)}>{n}</button>)}</div>
          </fieldset>
          <fieldset>
            <legend className="mono mute">Budget (USD)</legend>
            <div className="opts">{BUDGETS.map((b) => <button type="button" key={b} className={budget === b ? "on" : ""} aria-pressed={budget === b} onClick={() => setBudget(b)}>{b}</button>)}</div>
          </fieldset>
          <label className="field"><span className="mono mute">Your name</span><input name="name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ali Khan" {...({ toolparamdescription: "Sender's full name" } as Record<string, string>)} /></label>
          <label className="field"><span className="mono mute">About the project</span><textarea name="message" required value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} {...({ toolparamdescription: "What the sender needs: project, training or talk details" } as Record<string, string>)} placeholder="I need a Next.js website for my business / a MERN bootcamp for 30 students…" /></label>
          {err && <p className="form-err" role="alert">{err}</p>}
          <div className="form-actions">
            <button type="submit" className="btn btn-blue">Send on WhatsApp →</button>
            <button type="button" className="btn btn-line" onClick={viaEmail}>Send by email</button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- Floating WhatsApp button (appears after the hero) ---------- */
export function FloatWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(scrollY > innerHeight * 0.8 && scrollY < document.documentElement.scrollHeight - innerHeight * 1.6);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a className="wa-float" href={`${PROFILE.links.whatsapp}?text=${encodeURIComponent("Hi Tatheer! I found you on tatheerii.com")}`} target="_blank" rel="noopener"
          aria-label="Chat with Tatheer on WhatsApp" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}>
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden fill="currentColor"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3Zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.4 10.4 0 0 1-1.6-5.5C5.3 9.8 10.1 5.1 16 5.1s10.7 4.7 10.7 10.5S21.9 26.1 16 26.1Zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3Z"/></svg>
          <span>Chat now</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
