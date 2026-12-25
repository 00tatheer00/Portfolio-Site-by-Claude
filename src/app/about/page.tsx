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

export default function About() {
  return (
    <InfoPage page="about" label="About" title={<>About <span className="blue">S. Tatheer Hussain.</span></>} intro={<p>{ABOUT_TEXT[0]}</p>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      <h2>Who is S. Tatheer Hussain?</h2>
      {ABOUT_TEXT.slice(1).map((p) => <p key={p}>{p}</p>)}

      <h2>Major Recognition: {PRIMARY_AWARD.title}</h2>
      <p>
        {PRIMARY_AWARD.summary}{" "}
        <Link href={PRIMARY_AWARD.slug} className="blue" style={{ textDecoration: "underline" }}>
          Read the full award recognition details →
        </Link>
      </p>

      <h2>Organizations &amp; Leadership</h2>
      <ul>
        <li><strong>Tech4Edges® (Founder &amp; CEO):</strong> Software engineering and digital product company building scalable web applications and systems.</li>
        <li><strong>Emerging Edge School of Technology (EEST) (Managing Director):</strong> Technology education institute focused on practical software engineering and career-ready training.</li>
        <li><strong>University of Peshawar · IHS (Visiting Lecturer):</strong> Teaching undergraduate OOP, Software Engineering, and Programming Fundamentals.</li>
        <li><strong>Peaks &amp; Plans Tours and Travels (Tech Manager):</strong> Directing technology operations, web platforms, and digital transformation.</li>
      </ul>

      <h2>Career &amp; Teaching Experience</h2>
      <ul>{EXPERIENCE.map((x) => <li key={x.role}><strong>{x.role}</strong>, {x.org} <span className="mute">({x.when})</span></li>)}</ul>

      <h2>Technologies &amp; Engineering Stack</h2>
      <ul>{STACK.map(([, layer, items]) => <li key={layer}><strong>{layer}:</strong> {items.join(", ")}</li>)}</ul>

      <h2>Awards &amp; Recognition</h2>
      <ul>{WINS.map((w) => <li key={w.h}><strong>{w.h}</strong> <span className="mute">({w.k})</span></li>)}</ul>

      <h2>Services &amp; Collaborations</h2>
      <ul>{SERVICES.map((s) => <li key={s.t}><strong>{s.t}:</strong> {s.d}</li>)}</ul>

      <p><Link href="/contact" className="btn btn-blue">Work with {SITE.shortName} →</Link></p>
    </InfoPage>
  );
}
