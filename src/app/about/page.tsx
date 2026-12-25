import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { ABOUT_TEXT } from "@/lib/agent";
import { EXPERIENCE, PRIMARY_AWARD, SERVICES, STACK, WINS } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About S. Tatheer Hussain: Educationist of the Year 2026 (CPCX 2026), Software Engineer, Technology Educator, Founder & CEO of Tech4Edges®, Managing Director of EEST, and University of Peshawar lecturer.",
  alternates: { canonical: "/about", types: { "text/markdown": "/about.md" } },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/about#webpage`,
      url: `${SITE.url}/about`,
      name: `About | ${SITE.name}`,
      description: metadata.description,
      inLanguage: "en",
      dateModified: "2026-12-25",
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE.url}/about` },
      ],
    },
  ],
};

const ORGS = [
  { role: "Founder & CEO", org: "Tech4Edges®", desc: "Software engineering and digital product company building scalable web applications and systems." },
  { role: "Managing Director", org: "Emerging Edge School of Technology (EEST)", desc: "Technology education institute focused on practical software development and career-ready training." },
  { role: "Visiting Lecturer, Dept. of CS", org: "University of Peshawar · IHS", desc: "Teaching undergraduate OOP, Software Engineering, and Programming Fundamentals." },
  { role: "Tech Manager", org: "Peaks & Plans Tours and Travels", desc: "Directing technology operations, web platforms, and digital transformation." },
];

export default function About() {
  return (
    <InfoPage
      page="about"
      label="Biography & Authority"
      title={<>About <span className="blue">S. Tatheer Hussain.</span></>}
      intro={<p>{ABOUT_TEXT[0]}</p>}
      aside={
        <div className="info-stat-pill">
          <span className="mono mute">Key Recognition</span>
          <strong>{PRIMARY_AWARD.title}</strong>
          <span className="mono mute">{PRIMARY_AWARD.event}</span>
        </div>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      <section className="info-sec info-split">
        <div className="info-panel">
          <span className="mono mute">Profile</span>
          <h2>Who is S. Tatheer Hussain?</h2>
          {ABOUT_TEXT.slice(1).map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="info-panel info-panel-blue">
          <span className="mono" style={{ opacity: 0.85 }}>{PRIMARY_AWARD.event}</span>
          <h2>{PRIMARY_AWARD.title}</h2>
          <p>{PRIMARY_AWARD.summary}</p>
          <p style={{ marginTop: 24 }}>
            <Link href={PRIMARY_AWARD.slug} className="btn" style={{ background: "#fff", color: "var(--blue)" }}>
              View award &amp; photos →
            </Link>
          </p>
        </div>
      </section>

      <section className="info-sec">
        <span className="mono mute">Leadership &amp; Affiliations</span>
        <h2 className="info-h2">Organizations</h2>
        <div className="info-grid-4">
          {ORGS.map((o) => (
            <div className="info-card" key={o.org}>
              <span className="mono blue">{o.role}</span>
              <h3>{o.org}</h3>
              <p>{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-sec info-split">
        <div className="info-panel">
          <span className="mono mute">Timeline</span>
          <h2>Career &amp; Teaching Experience</h2>
          <ul className="info-list">
            {EXPERIENCE.map((x) => (
              <li key={x.role}>
                <strong>{x.role}</strong> — {x.org} <span className="mono mute">({x.when})</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="info-panel">
          <span className="mono mute">Recognition</span>
          <h2>Awards &amp; Achievements</h2>
          <ul className="info-list">
            {WINS.map((w) => (
              <li key={w.h}>
                <strong>{w.h}</strong> <span className="mono mute">({w.k})</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="info-sec">
        <span className="mono mute">Technical Expertise</span>
        <h2 className="info-h2">Technologies &amp; Stack</h2>
        <div className="info-grid-5">
          {STACK.map(([code, layer, items]) => (
            <div className="info-card" key={layer}>
              <span className="mono mute">{code}</span>
              <h3>{layer}</h3>
              <p>{items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-sec">
        <span className="mono mute">Collaborations</span>
        <h2 className="info-h2">Services</h2>
        <div className="info-grid-4">
          {SERVICES.map((s) => (
            <div className="info-card" key={s.n}>
              <span className="mono mute">({s.n})</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 32 }}>
          <Link href="/contact" className="btn btn-blue">Work with {SITE.shortName} →</Link>
        </p>
      </section>
    </InfoPage>
  );
}
