import Link from "next/link";
import { PAGES, type PageKey } from "@/lib/agent";
import { SITE } from "@/lib/site";

/** Lightweight server-rendered layout for the About / Contact / Terms / Privacy pages. */
export default function InfoPage({ page, label, title, intro, children }: {
  page: PageKey; label: string; title: React.ReactNode; intro?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <>
      <header className="info-nav">
        <div className="wrap">
          <Link href="/" className="brand"><i aria-hidden>ST</i><span>Tatheer</span></Link>
          <nav aria-label="Site">
            <Link href="/about" aria-current={page === "about" ? "page" : undefined}>About</Link>
            <Link href="/awards/educationist-of-the-year-2026" aria-current={page === "award" ? "page" : undefined}>Award 2026</Link>
            <Link href="/contact" aria-current={page === "contact" ? "page" : undefined}>Contact</Link>
            <Link href="/#hire" className="btn btn-blue">Hire me</Link>
          </nav>
        </div>
      </header>
      <main id="main" className="info">
        <div className="wrap">
          <span className="label"><i />{label}</span>
          <h1 className="h2">{title}</h1>
          {intro && <div className="info-intro">{intro}</div>}
          <div className="info-body">{children}</div>
        </div>
      </main>
      <footer className="info-foot">
        <div className="wrap">
          <span>© 2026 {SITE.name}</span>
          <nav aria-label="Legal and info">
            <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/awards/educationist-of-the-year-2026">Award 2026</Link><Link href="/contact">Contact</Link>
            <Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link>
            <a href={PAGES[page].md} type="text/markdown">Markdown</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
