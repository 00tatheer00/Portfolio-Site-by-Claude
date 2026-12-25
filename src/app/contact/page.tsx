import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { PROFILE, SERVICES } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact S. Tatheer Hussain (Educationist of the Year 2026) for software engineering, Tech4Edges® projects, EEST training, or talks. Peshawar & remote.",
  alternates: { canonical: "/contact", types: { "text/markdown": "/contact.md" } },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE.url}/contact#webpage`,
      url: `${SITE.url}/contact`,
      name: `Contact | ${SITE.name}`,
      description: metadata.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE.url}/contact` },
      ],
    },
  ],
};

export default function Contact() {
  return (
    <InfoPage
      page="contact"
      label="Contact"
      title={<>Let&apos;s <span className="blue">talk.</span></>}
      intro={<p>For web projects, training, university courses, or speaking invitations. I usually reply within 24 hours.</p>}
      aside={
        <div className="info-stat-pill">
          <span className="mono mute">Location</span>
          <strong>{PROFILE.location}</strong>
          <span className="mono mute">On-site &amp; remote worldwide</span>
        </div>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />

      <section className="info-sec">
        <div className="info-grid-4">
          <a className="cc" href={PROFILE.links.whatsapp} target="_blank" rel="noopener noreferrer"><span className="mono mute">WhatsApp</span><strong>{PROFILE.phone}</strong></a>
          <a className="cc" href={`mailto:${PROFILE.email}`}><span className="mono mute">Email</span><strong>{PROFILE.email}</strong></a>
          <a className="cc" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer"><span className="mono mute">LinkedIn</span><strong>in/tatheer-hussain</strong></a>
          <a className="cc" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer"><span className="mono mute">GitHub</span><strong>00tatheer00</strong></a>
          <a className="cc" href={PROFILE.links.youtube} target="_blank" rel="noopener noreferrer"><span className="mono mute">YouTube</span><strong>@statheerhussain</strong></a>
          <a className="cc" href={PROFILE.links.facebook} target="_blank" rel="noopener noreferrer"><span className="mono mute">Facebook</span><strong>tatheer_hussainsth</strong></a>
          <a className="cc" href={PROFILE.links.linktree} target="_blank" rel="noopener noreferrer"><span className="mono mute">Linktree</span><strong>tatheer_hussain</strong></a>
          <a className="cc" href={PROFILE.links.projects} target="_blank" rel="noopener noreferrer"><span className="mono mute">Projects</span><strong>tatheer-projects</strong></a>
        </div>
      </section>

      <section className="info-sec">
        <span className="mono mute">How we can work together</span>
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
          <Link href="/#hire" className="btn btn-blue">Use the project enquiry form →</Link>
        </p>
      </section>
    </InfoPage>
  );
}
