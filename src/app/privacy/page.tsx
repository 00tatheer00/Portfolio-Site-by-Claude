import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { PRIVACY, LEGAL_UPDATED } from "@/lib/agent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How tatheerii.com handles your information: no cookies, no tracking, contact messages go straight to WhatsApp or email.",
  alternates: { canonical: "/privacy", types: { "text/markdown": "/privacy.md" } },
};

export default function Privacy() {
  return (
    <InfoPage page="privacy" label="Legal" title="Privacy Policy" intro={<p className="mono mute">Last updated {LEGAL_UPDATED}</p>}>
      <div className="info-grid-2">
        {PRIVACY.map((t, i) => (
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
