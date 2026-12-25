import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { ABOUT_TEXT } from "@/lib/agent";
import { PRIMARY_AWARD } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${PRIMARY_AWARD.title} — ${PRIMARY_AWARD.event}`,
  description:
    "S. Tatheer Hussain was honoured with Educationist of the Year 2026 at the Connected Pakistan Awards (CPCX 2026) for software engineering education and mentoring 2,000+ developers.",
  alternates: {
    canonical: PRIMARY_AWARD.slug,
    types: { "text/markdown": `${PRIMARY_AWARD.slug}.md` },
  },
};

const awardJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}${PRIMARY_AWARD.slug}#webpage`,
      url: `${SITE.url}${PRIMARY_AWARD.slug}`,
      name: `${PRIMARY_AWARD.title} | ${SITE.name}`,
      description: PRIMARY_AWARD.summary,
      inLanguage: "en",
      dateModified: "2026-12-25",
      about: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: PRIMARY_AWARD.title, item: `${SITE.url}${PRIMARY_AWARD.slug}` },
      ],
    },
  ],
};

export default function EducationistAwardPage() {
  return (
    <InfoPage
      page="award"
      label="Award Recognition · 2026"
      title={<>{PRIMARY_AWARD.title} <span className="blue">CPCX 2026.</span></>}
      intro={<p>{PRIMARY_AWARD.summary}</p>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(awardJsonLd) }} />

      <div className="award-detail-card">
        {PRIMARY_AWARD.image ? (
          <div className="award-photo-wrap">
            <Image
              src={PRIMARY_AWARD.image}
              alt={PRIMARY_AWARD.imageAlt}
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 760px) 100vw, 760px"
              className="award-photo"
            />
          </div>
        ) : (
          <div className="award-plaque" role="img" aria-label={`${PRIMARY_AWARD.title} — ${PRIMARY_AWARD.event}`}>
            <span className="mono">{PRIMARY_AWARD.event}</span>
            <strong>{PRIMARY_AWARD.title}</strong>
            <span>Awarded to {PRIMARY_AWARD.recipient} · {PRIMARY_AWARD.year}</span>
          </div>
        )}

        <dl className="award-meta-grid">
          <div><dt className="mono mute">Award Title</dt><dd>{PRIMARY_AWARD.title}</dd></div>
          <div><dt className="mono mute">Awarding Organization</dt><dd>{PRIMARY_AWARD.event}</dd></div>
          <div><dt className="mono mute">Year</dt><dd>{PRIMARY_AWARD.year}</dd></div>
          <div><dt className="mono mute">Recipient</dt><dd>{PRIMARY_AWARD.recipient}</dd></div>
        </dl>

        {PRIMARY_AWARD.verificationUrl && (
          <p style={{ marginTop: 20 }}>
            <a href={PRIMARY_AWARD.verificationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
              Verify official award listing ↗
            </a>
          </p>
        )}
      </div>

      <h2>About the Recipient</h2>
      {ABOUT_TEXT.map((p) => <p key={p}>{p}</p>)}

      <p className="award-nav-links">
        <Link href="/about" className="btn btn-line">Read full biography →</Link>{" "}
        <Link href="/contact" className="btn btn-blue">Invite for talks or training →</Link>
      </p>
    </InfoPage>
  );
}
