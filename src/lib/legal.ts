import { PROFILE } from "./data";
import { SITE } from "./site";

export type LegalSection = {
  id: string;
  h: string;
  p: string[];
  bullets?: string[];
};

export const AUTOMATION_LEGAL_UPDATED = "27 December 2026";

export const AUTOMATION_PRIVACY: LegalSection[] = [
  {
    id: "introduction",
    h: "Introduction",
    p: [
      `This Privacy Policy explains how Tatheer Automation, a personal automation ecosystem operated by ${SITE.name} (${SITE.url}), accesses, processes, and handles information when connected to services such as Google Gmail, Google Calendar, WhatsApp, and other authorized integrations.`,
      "These workflows are operated primarily through a self-hosted n8n automation environment and user-authorized OAuth integrations for personal productivity, notifications, scheduling, and explicitly configured automation tasks.",
    ],
  },
  {
    id: "information-we-access",
    h: "Information We Access",
    p: [
      "Depending on the specific integrations and scopes you explicitly authorize, workflows may access only the fields required to execute the configured task, such as:",
    ],
    bullets: [
      "Basic Google account profile identifiers (such as email address) needed to establish an OAuth connection.",
      "Gmail message metadata (sender, subject, timestamps, labels) and message bodies when an email-processing workflow is enabled.",
      "Google Calendar event details (event titles, start/end times, reminders, and calendar identifiers) when calendar automation is enabled.",
      "WhatsApp message payloads, sender identifiers, and delivery status updates when WhatsApp triggers or notifications are configured.",
      "Configuration parameters and execution logs generated during workflow runs.",
    ],
  },
  {
    id: "gmail-api-usage",
    h: "Gmail API Usage",
    p: [
      "Gmail access is used solely for user-authorized automation workflows. Email data is never accessed for advertising, profiling, or unrelated third-party marketing.",
      "When authorized, email information may be processed for notifications, concise summaries, classification or labeling, routing, and other explicitly configured automation tasks.",
    ],
  },
  {
    id: "google-calendar-api-usage",
    h: "Google Calendar API Usage",
    p: [
      "When Google Calendar access is authorized, calendar data may be used for scheduling, checking availability, creating or updating events, and sending reminders through connected notification channels.",
      "Calendar data is accessed only to the extent required by the active workflow.",
    ],
  },
  {
    id: "whatsapp-integration",
    h: "WhatsApp Integration",
    p: [
      "WhatsApp integration may be used to deliver automated alerts, reminders, or summaries, or to trigger explicitly configured workflows in response to incoming messages.",
      "Only the message content and metadata necessary to route or respond to the workflow are processed.",
    ],
  },
  {
    id: "automation-and-data-processing",
    h: "Automation and Data Processing",
    p: [
      "Data processing occurs primarily through self-hosted n8n workflows and the connected services configured within each workflow.",
      "External AI services (such as language model APIs) may receive information only when a workflow is explicitly configured to send specific inputs to that provider for tasks like summarization or classification. Workflows that do not include an external AI node do not transmit data to AI providers.",
    ],
  },
  {
    id: "data-storage-and-security",
    h: "Data Storage and Security",
    p: [
      "OAuth credentials, workflow definitions, and execution logs may be stored within the self-hosted n8n instance and its underlying server environment as needed for automation operation and troubleshooting.",
      "Reasonable technical measures (such as HTTPS transport, restricted server access, and scoped OAuth permissions) are used to protect stored credentials and workflow data. However, no method of electronic storage or transmission is guaranteed to be completely secure, and no formal security certifications or regulatory compliance attestations are claimed.",
    ],
  },
  {
    id: "third-party-services",
    h: "Third-Party Services",
    p: [
      "Connected integrations—including Google APIs (Gmail, Google Calendar), WhatsApp, hosting infrastructure, and any explicitly configured external AI providers—are governed by their respective terms of service and privacy policies.",
    ],
  },
  {
    id: "data-sharing",
    h: "Data Sharing",
    p: [
      "Information accessed through Tatheer Automation is not sold or rented to third parties.",
      "Data is transmitted only to third-party services or external AI providers that are explicitly configured inside an active workflow, or if disclosure is required by applicable law.",
    ],
  },
  {
    id: "data-retention-and-deletion",
    h: "Data Retention and Deletion",
    p: [
      "OAuth tokens and workflow execution logs are retained only for as long as necessary to run and maintain the configured automations, or until you revoke access or request deletion.",
      "You may request deletion of stored workflow logs or connection records at any time using the contact details below.",
    ],
  },
  {
    id: "user-control-and-permissions",
    h: "User Control and Permissions",
    p: [
      "You remain in control of your connected accounts and permissions at all times. You can revoke Google OAuth permissions at any time through your Google Account permissions settings (https://myaccount.google.com/permissions).",
      "You may also disable, pause, or delete individual workflows and stored credentials within the self-hosted n8n environment.",
    ],
  },
  {
    id: "contact-information",
    h: "Contact Information",
    p: [
      `For questions about this Privacy Policy, data handling, or deletion requests, contact ${SITE.name}:`,
    ],
    bullets: [
      `Email: ${PROFILE.email}`,
      `Website: ${SITE.url}/contact`,
    ],
  },
  {
    id: "policy-updates",
    h: "Policy Updates",
    p: [
      `This Privacy Policy may be updated from time to time to reflect changes in connected integrations, workflows, or operational practices. The "Last updated" date at the top of this page indicates the most recent revision.`,
    ],
  },
];

export const AUTOMATION_TERMS: LegalSection[] = [
  {
    id: "introduction",
    h: "Introduction",
    p: [
      `These Terms of Service govern access to and use of Tatheer Automation (${SITE.url}/terms) and its connected personal automation workflows operated by ${SITE.name}, including self-hosted n8n integrations with Google Gmail, Google Calendar, WhatsApp, and related services.`,
      "By authorizing an integration or using these automation workflows, you agree to these terms.",
    ],
  },
  {
    id: "acceptable-use",
    h: "Acceptable Use",
    p: [
      "You agree to use Tatheer Automation only for lawful, authorized personal or internal productivity purposes. You must not use any workflow to send unsolicited spam, violate third-party platform policies, bypass rate limits or access controls, or process data without proper authorization.",
    ],
  },
  {
    id: "authorized-account-access",
    h: "Authorized Account Access",
    p: [
      "Integrations with Google Gmail, Google Calendar, WhatsApp, or other connected services operate only on accounts and scopes explicitly authorized by the account owner via OAuth or API credentials.",
      "You are responsible for ensuring you have the right to connect any account or data source to an automation workflow, and you may revoke access at any time.",
    ],
  },
  {
    id: "automation-responsibilities",
    h: "Automation Responsibilities",
    p: [
      "Automated workflows execute actions—such as reading messages, classifying items, sending reminders, or forwarding payloads to explicitly configured services—based on the rules you configure.",
      "You are responsible for reviewing workflow logic, testing triggers and filters, and verifying outputs before relying on automated actions for critical decisions.",
    ],
  },
  {
    id: "third-party-services",
    h: "Third-Party Services",
    p: [
      "Tatheer Automation relies on third-party platforms and APIs, including Google (Gmail and Google Calendar), WhatsApp, hosting providers, and any external AI services configured in a workflow.",
      "Use of those platforms remains subject to their respective terms of service and policies. Tatheer Automation is not responsible for outages, policy changes, or actions taken by third-party providers.",
    ],
  },
  {
    id: "data-and-account-security",
    h: "Data and Account Security",
    p: [
      "Reasonable care is taken to protect self-hosted n8n credentials, OAuth tokens, and workflow configurations. You are responsible for maintaining the security of your connected Google, WhatsApp, and administrative accounts.",
      "Handling of personal and integration data is described in the Privacy Policy at /privacy-policy.",
    ],
  },
  {
    id: "service-availability",
    h: "Service Availability",
    p: [
      "Tatheer Automation is operated as a personal automation ecosystem on a best-effort basis. No uptime guarantee or service-level agreement (SLA) is provided, and workflows may be paused, modified, or discontinued at any time.",
    ],
  },
  {
    id: "limitation-of-liability",
    h: "Limitation of Liability",
    p: [
      `To the maximum extent permitted by applicable law, Tatheer Automation and ${SITE.name} are provided "as is" without warranties of any kind, and shall not be liable for any indirect, incidental, consequential, or data-loss damages arising from workflow execution, missed notifications, or third-party API interruptions.`,
    ],
  },
  {
    id: "changes-to-terms",
    h: "Changes to Terms",
    p: [
      `These Terms of Service may be updated periodically. Continued use of the automation workflows after updates are posted on this page constitutes acceptance of the revised terms.`,
    ],
  },
  {
    id: "contact-information",
    h: "Contact Information",
    p: [
      `If you have questions regarding these Terms of Service, please contact ${SITE.name}:`,
    ],
    bullets: [
      `Email: ${PROFILE.email}`,
      `Website: ${SITE.url}/contact`,
    ],
  },
];
