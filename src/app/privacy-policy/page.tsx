import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import LegalDocument from "@/components/LegalDocument";
import { AUTOMATION_LEGAL_UPDATED, AUTOMATION_PRIVACY } from "@/lib/legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy – Tatheer Automation" },
  description:
    "Privacy Policy for Tatheer Automation: how personal n8n workflows access and process Google Gmail, Google Calendar, WhatsApp, and connected services.",
  alternates: { canonical: "/privacy-policy" },
};

export default function AutomationPrivacyPolicy() {
  return (
    <InfoPage
      page="privacy-policy"
      label="Tatheer Automation · Legal"
      title={<>Privacy <span className="blue">Policy.</span></>}
      intro={
        <p>
          How Tatheer Automation accesses and processes data through self-hosted n8n workflows and user-authorized integrations including Google Gmail, Google Calendar, and WhatsApp.
        </p>
      }
      aside={
        <div className="info-stat-pill">
          <span className="mono mute">Last updated</span>
          <strong>{AUTOMATION_LEGAL_UPDATED}</strong>
          <span className="mono mute">{SITE.url}/privacy-policy</span>
        </div>
      }
    >
      <LegalDocument
        sections={AUTOMATION_PRIVACY}
        siblingHref="/terms"
        siblingLabel="Terms of Service"
      />
    </InfoPage>
  );
}
