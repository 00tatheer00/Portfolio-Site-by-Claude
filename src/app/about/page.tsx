import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { ABOUT_TEXT } from "@/lib/agent";
import { EXPERIENCE, WINS } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About S Tatheer Hussain: Senior Software Developer, University of Peshawar lecturer and full-stack trainer who has mentored 2,000+ developers.",
  alternates: { canonical: "/about", types: { "text/markdown": "/about.md" } },
};

export default function About() {
  return (
    <InfoPage page="about" label="About" title={<>About <span className="blue">Tatheer.</span></>} intro={<p>{ABOUT_TEXT[0]}</p>}>
      {ABOUT_TEXT.slice(1).map((p) => <p key={p}>{p}</p>)}
      <h2>Experience</h2>
      <ul>{EXPERIENCE.map((x) => <li key={x.role}><strong>{x.role}</strong>, {x.org} <span className="mute">({x.when})</span></li>)}</ul>
      <h2>Recognition</h2>
      <ul>{WINS.map((w) => <li key={w.h}>{w.h} <span className="mute">({w.k})</span></li>)}</ul>
      <p><Link href="/contact" className="btn btn-blue">Work with {SITE.shortName} →</Link></p>
    </InfoPage>
  );
}
