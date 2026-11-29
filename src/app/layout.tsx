import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE, FAQ } from "@/lib/site";
import { PROFILE, EXPERIENCE, CERTS, WINS, STACK } from "@/lib/data";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--f-display", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "profile",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: SITE.locale,
    firstName: "Tatheer",
    lastName: "Hussain",
    username: "00tatheer00",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: {
    "geo.region": SITE.geo.region,
    "geo.placename": SITE.geo.placename,
    "geo.position": `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#F3EFE7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const sameAs = [PROFILE.links.linkedin, PROFILE.links.github, PROFILE.links.projects];
const personId = `${SITE.url}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: SITE.name,
      alternateName: ["Tatheer Hussain", "Tatheer"],
      url: SITE.url,
      image: `${SITE.url}/tatheer.jpg`,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      jobTitle: ["Senior Software Developer", "Visiting Lecturer", "Full Stack Development Trainer"],
      description: SITE.longDescription,
      worksFor: [
        { "@type": "Organization", name: "Tech4Edges" },
        { "@type": "CollegeOrUniversity", name: "University of Peshawar", url: "https://www.uop.edu.pk" },
        { "@type": "Organization", name: "Saylani Mass IT Training" },
        { "@type": "Organization", name: "Peaks & Plans Tours and Travels" },
      ],
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Peshawar" },
      hasCredential: CERTS.map(([y, t, o]) => ({ "@type": "EducationalOccupationalCredential", name: t, recognizedBy: { "@type": "Organization", name: o }, dateCreated: y })),
      award: WINS.map((w) => `${w.h} (${w.k})`),
      knowsAbout: [...STACK.flatMap(([, , s]) => s), "Software Engineering", "System Design", "Teaching", "Curriculum Design", "Artificial Intelligence", "Web Application Security"],
      knowsLanguage: ["English", "Urdu"],
      address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressRegion: "Khyber Pakhtunkhwa", addressCountry: "PK" },
      homeLocation: { "@type": "Place", name: "Peshawar, Pakistan", geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } },
      hasOccupation: EXPERIENCE.filter((x) => x.t !== "edu").slice(0, 4).map((x) => ({
        "@type": "Occupation", name: x.role, occupationLocation: { "@type": "City", name: "Peshawar" }, skills: x.tags.join(", "),
      })),
      sameAs,
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
      inLanguage: "en",
      dateModified: "2026-11-29",
      mainEntity: { "@id": personId },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE.url}/tatheer.jpg` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#service`,
      name: `${SITE.name}: Web Development & Tech Training`,
      url: SITE.url,
      image: `${SITE.url}/opengraph-image.jpg`,
      provider: { "@id": personId },
      areaServed: [{ "@type": "City", name: "Peshawar" }, { "@type": "Country", name: "Pakistan" }, "Worldwide (remote)"],
      address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressRegion: "Khyber Pakhtunkhwa", addressCountry: "PK" },
      geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      email: PROFILE.email,
      telephone: PROFILE.phone,
      serviceType: ["Full-stack web development", "System design", "Technical training", "Curriculum design", "Tech talks"],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

// Runs before first paint: skip the intro loader on repeat visits in the same session.
const noLoader = `try{if(sessionStorage.getItem('st-seen'))document.documentElement.classList.add('no-loader');sessionStorage.setItem('st-seen','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noLoader }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body data-theme="light">
        <a href="#main" className="skip">Skip to content</a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
