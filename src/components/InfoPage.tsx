import Link from "next/link";
import { PAGES, type PageKey } from "@/lib/agent";
import { SITE } from "@/lib/site";

/** Full-width server-rendered editorial layout for About / Award / Contact / Terms / Privacy pages. */
export default function InfoPage({ page, label, title, intro, aside, children }: {
  page: PageKey;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="info-nav">
        <div className="wrap">
          <Link href="/" className="brand"><i aria-hidden>ST</i><span>Tatheer</span></Link>
          <nav className="info-pill" aria-label="Site">
            <Link href="/" aria-current={page === "home" ? "page" : undefined}>Home</Link>
            <Link href="/about" aria-current={page === "about" ? "page" : undefined}>About</Link>
            <Link href="/awards/educationist-of-the-year-2026" aria-current={page === "award" ? "page" : undefined}>Award 2026</Link>
            <Link href="/contact" aria-current={page === "contact" ? "page" : undefined}>Contact</Link>
          </nav>
          <Link href="/#hire" className="btn btn-blue info-cta">Hire me <span aria-hidden>→</span></Link>
        </div>
      </header>
      <main id="main" className="info">
        <div className="wrap">
          <div className="info-hero">
            <span className="label"><i />{label}</span>
            <h1 className="h2 info-title">{title}</h1>
            {(intro || aside) && (
              <div className="info-hero-grid">
                {intro && <div className="info-intro">{intro}</div>}
                {aside && <div className="info-aside">{aside}</div>}
              </div>
            )}
          </div>
          <div className="info-body">{children}</div>
        </div>
      </main>
      <footer className="info-foot">
        <div className="wrap">
          <div className="info-foot-top">
            <div>
              <span className="mono mute">S. Tatheer Hussain · Peshawar, Pakistan</span>
              <p className="info-foot-tag">Educationist of the Year 2026 · Software Engineer · Technology Educator</p>
            </div>
            <Link href="/#hire" className="btn btn-blue">Start a project →</Link>
          </div>
          <div className="info-foot-bot">
            <span>© 2026 {SITE.name}</span>
            <nav aria-label="Legal and info">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/awards/educationist-of-the-year-2026">Award 2026</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
              <Link href="/privacy">Site Privacy</Link>
              {page !== "privacy-policy" && <a href={PAGES[page].md} type="text/markdown">Markdown</a>}
              <a href="/llms.txt">llms.txt</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
