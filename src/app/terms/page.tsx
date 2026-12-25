import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { TERMS, LEGAL_UPDATED } from "@/lib/agent";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for tatheerii.com, the website of S. Tatheer Hussain.",
  alternates: { canonical: "/terms", types: { "text/markdown": "/terms.md" } },
};

export default function Terms() {
  return (
    <InfoPage page="terms" label="Legal" title="Terms of Use" intro={<p className="mono mute">Last updated {LEGAL_UPDATED}</p>}>
      <div className="info-grid-2">
        {TERMS.map((t, i) => (
          <section className="info-card" key={t.h}>
            <span className="mono mute">0{i + 1}</span>
            <h2>{t.h}</h2>
            <p>{t.p}</p>
          </section>
        ))}
      </div>
    </InfoPage>
  );
}
