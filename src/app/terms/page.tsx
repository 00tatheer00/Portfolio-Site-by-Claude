import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import LegalDocument from "@/components/LegalDocument";
import { AUTOMATION_LEGAL_UPDATED, AUTOMATION_TERMS } from "@/lib/legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service – Tatheer Automation" },
  description:
    "Terms of Service for Tatheer Automation: acceptable use, authorized Google OAuth and WhatsApp integrations, self-hosted n8n responsibilities, and liability.",
  alternates: { canonical: "/terms", types: { "text/markdown": "/terms.md" } },
};

export default function Terms() {
  return (
    <InfoPage
      page="terms"
      label="Tatheer Automation · Legal"
      title={<>Terms of <span className="blue">Service.</span></>}
      intro={
        <p>
          Terms governing access to and use of Tatheer Automation, its self-hosted n8n workflows, and connected Google Gmail, Google Calendar, and WhatsApp integrations.
        </p>
      }
      aside={
        <div className="info-stat-pill">
          <span className="mono mute">Last updated</span>
          <strong>{AUTOMATION_LEGAL_UPDATED}</strong>
          <span className="mono mute">{SITE.url}/terms</span>
        </div>
      }
    >
      <LegalDocument
        sections={AUTOMATION_TERMS}
        siblingHref="/privacy-policy"
        siblingLabel="Privacy Policy"
      />
    </InfoPage>
  );
}
