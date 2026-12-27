import Link from "next/link";
import type { LegalSection } from "@/lib/legal";

/** Shared editorial layout for Tatheer Automation legal pages (/privacy-policy and /terms). */
export default function LegalDocument({
  sections,
  siblingHref,
  siblingLabel,
}: {
  sections: LegalSection[];
  siblingHref: string;
  siblingLabel: string;
}) {
  return (
    <div className="legal-wrap">
      <div className="legal-top-links">
        <Link href="/" className="btn btn-line">← Back to home</Link>
        <Link href={siblingHref} className="btn btn-blue">{siblingLabel} →</Link>
      </div>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="Table of contents">
          <span className="mono mute">Contents</span>
          <nav>
            <ol>
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span className="mono mute">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s.h}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="legal-sections">
          {sections.map((s, i) => (
            <section className="info-card legal-section" id={s.id} key={s.id}>
              <span className="mono mute">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.h}</h2>
              {s.p.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {s.bullets && (
                <ul className="legal-bullets">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
