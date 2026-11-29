import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { SITE, FAQ } from "@/lib/site";
import { PROFILE, EXPERIENCE, CERTS, WINS, STACK, SERVICES } from "@/lib/data";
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
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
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
      publisher: { "@id": `${SITE.url}/#organization` },
      about: { "@id": personId },
    },
    {
      // The business: Tatheer's independent web-development & training practice.
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: "Tatheer: Web Development & Tech Training",
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.png`, width: 512, height: 512 },
      image: [`${SITE.url}/opengraph-image.jpg`, `${SITE.url}/tatheer.jpg`],
      description: "Independent full-stack web development, system design and technical training by S Tatheer Hussain, based in Peshawar, Pakistan and serving clients worldwide.",
      founder: { "@id": personId },
      employee: { "@id": personId },
      email: PROFILE.email,
      telephone: PROFILE.phone,
      priceRange: "$$",
      currenciesAccepted: "USD, PKR",
      address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressRegion: "Khyber Pakhtunkhwa", addressCountry: "PK" },
      geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.geo.lat},${SITE.geo.lng}`,
      areaServed: [{ "@type": "City", name: "Peshawar" }, { "@type": "Country", name: "Pakistan" }, { "@type": "Place", name: "Worldwide (remote)" }],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", email: PROFILE.email, telephone: PROFILE.phone, url: `${SITE.url}/contact`, availableLanguage: ["English", "Urdu"], areaServed: "Worldwide" },
        { "@type": "ContactPoint", contactType: "customer support", email: PROFILE.email, url: `${SITE.url}/contact`, availableLanguage: ["English", "Urdu"] },
      ],
      knowsAbout: ["Web development", "Next.js", "Node.js", "Laravel", "System design", "Technical training", "Curriculum design"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICES.map((sv) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: sv.t, description: sv.d, provider: { "@id": `${SITE.url}/#organization` } } })),
      },
      sameAs,
      publishingPrinciples: `${SITE.url}/terms`,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

/* Runs in <head> before the page paints (no bundle needed). Signals the loader to exit (html.ld-done)
   once the intro has played (~3s) AND the brand fonts + hero photo are ready. Max 10s. */
const loaderGate = `(function(){var d=document.documentElement,t0=performance.now(),MIN=3000,MAX=10000,fin=false;
function done(){if(fin)return;fin=true;d.classList.add('ld-done')}
function font(v,w){try{var f=getComputedStyle(d).getPropertyValue(v).split(',')[0].trim();return f&&document.fonts?document.fonts.load(w+' 64px '+f).catch(function(){}):null}catch(e){return null}}
function img(){var i=document.querySelector('.photo img');return i&&!i.complete?new Promise(function(r){i.addEventListener('load',r);i.addEventListener('error',r)}):null}
function go(){Promise.all([font('--f-display','800'),font('--f-sans','400'),img()]).then(function(){setTimeout(done,Math.max(0,MIN-(performance.now()-t0)))},function(){setTimeout(done,Math.max(0,MIN-(performance.now()-t0)))})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(done,MAX);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body data-theme="light">
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
