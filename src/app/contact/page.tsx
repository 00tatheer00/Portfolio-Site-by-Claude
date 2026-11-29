import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { PROFILE, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact S Tatheer Hussain for web development, technical training or a talk. WhatsApp, email and LinkedIn. Peshawar, Pakistan & remote.",
  alternates: { canonical: "/contact", types: { "text/markdown": "/contact.md" } },
};

export default function Contact() {
  return (
    <InfoPage page="contact" label="Contact" title={<>Let&apos;s <span className="blue">talk.</span></>}
      intro={<p>For web projects, training, university courses or talks. I usually reply within 24 hours.</p>}>
      <div className="contact-cards">
        <a className="cc" href={PROFILE.links.whatsapp} target="_blank" rel="noopener"><span className="mono mute">WhatsApp</span><strong>{PROFILE.phone}</strong></a>
        <a className="cc" href={`mailto:${PROFILE.email}`}><span className="mono mute">Email</span><strong>{PROFILE.email}</strong></a>
        <a className="cc" href={PROFILE.links.linkedin} target="_blank" rel="noopener"><span className="mono mute">LinkedIn</span><strong>in/tatheer-hussain</strong></a>
        <a className="cc" href={PROFILE.links.github} target="_blank" rel="noopener"><span className="mono mute">GitHub</span><strong>00tatheer00</strong></a>
      </div>
      <p><strong>Location:</strong> {PROFILE.location}. Available on-site in Peshawar and remotely worldwide.</p>
      <h2>What I can help with</h2>
      <ul>{SERVICES.map((s) => <li key={s.t}><strong>{s.t}:</strong> {s.d}</li>)}</ul>
      <p><Link href="/#hire" className="btn btn-blue">Use the project form →</Link></p>
    </InfoPage>
  );
}
