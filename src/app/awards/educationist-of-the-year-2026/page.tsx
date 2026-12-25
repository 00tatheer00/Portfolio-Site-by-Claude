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
    "S. Tatheer Hussain was honoured with the Educationist of the Year 2026 award at the Connected Pakistan Awards (CPCX 2026).",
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
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE.url}${PRIMARY_AWARD.stageImage}` },
      ...(PRIMARY_AWARD.verificationUrl ? { significantLink: PRIMARY_AWARD.verificationUrl } : {}),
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
      label="Award Recognition · CPCX 2026"
      title={<>{PRIMARY_AWARD.title.split(" 2026")[0]} <span className="blue">2026.</span></>}
      intro={<p>{PRIMARY_AWARD.summary}</p>}
      aside={
        <div className="info-stat-pill">
          <span className="mono mute">Connected Pakistan Awards</span>
          <strong>{PRIMARY_AWARD.title}</strong>
          <span className="mono mute">CPCX {PRIMARY_AWARD.year} · {PRIMARY_AWARD.recipient}</span>
        </div>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(awardJsonLd) }} />

      <section className="info-sec" aria-label="Award photographs">
        <div className="award-gallery">
          <figure className="award-fig award-fig-wide">
            <Image
              src={PRIMARY_AWARD.stageImage}
              alt={PRIMARY_AWARD.stageImageAlt}
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 900px) 100vw, 60vw"
              className="award-photo"
            />
            <figcaption className="mono mute">Stage presentation · Connected Pakistan Awards (CPCX 2026)</figcaption>
          </figure>
          <figure className="award-fig">
            <Image
              src={PRIMARY_AWARD.image}
              alt={PRIMARY_AWARD.imageAlt}
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 900px) 100vw, 38vw"
              className="award-photo"
            />
            <figcaption className="mono mute">{PRIMARY_AWARD.recipient} with the CPCX 2026 trophy</figcaption>
          </figure>
        </div>

        <dl className="award-facts-bar">
          <div><dt className="mono mute">Award Title</dt><dd>{PRIMARY_AWARD.title}</dd></div>
          <div><dt className="mono mute">Awarding Organization</dt><dd>{PRIMARY_AWARD.event}</dd></div>
          <div><dt className="mono mute">Year</dt><dd>{PRIMARY_AWARD.year}</dd></div>
          <div><dt className="mono mute">Recipient</dt><dd>{PRIMARY_AWARD.recipient}</dd></div>
        </dl>

        {PRIMARY_AWARD.verificationUrl && (
          <p style={{ marginTop: 24 }}>
            <a href={PRIMARY_AWARD.verificationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
              Verify official award listing ↗
            </a>
          </p>
        )}
      </section>

      <section className="info-sec info-split">
        <div className="info-panel info-panel-dark">
          <span className="mono" style={{ opacity: 0.75 }}>About the Recipient</span>
          <h2>{PRIMARY_AWARD.recipient}</h2>
          {ABOUT_TEXT.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="info-panel">
          <span className="mono mute">Education &amp; Leadership</span>
          <h2>Engineering &amp; Mentorship</h2>
          {ABOUT_TEXT.slice(2).map((p) => <p key={p}>{p}</p>)}
          <div className="award-nav-links">
            <Link href="/about" className="btn btn-line">Read full biography →</Link>
            <Link href="/contact" className="btn btn-blue">Invite for talks or training →</Link>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
