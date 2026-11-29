import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: "variable", axes: ["wdth", "opsz"], variable: "--f-display" });
const sans = Geist({ subsets: ["latin"], variable: "--f-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://tatheer.dev"),
  title: "S Tatheer Hussain | Software Engineer & Educator",
  description:
    "S Tatheer Hussain: Senior Software Developer and Visiting Lecturer from Peshawar. Builds scalable systems and has mentored 2,000+ developers.",
  openGraph: {
    title: "S Tatheer Hussain | Software Engineer & Educator",
    description: "Builds scalable systems. Has mentored 2,000+ developers.",
    images: ["/tatheer.jpg"],
  },
};

export const viewport = { themeColor: "#F3EFE7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body data-theme="light">{children}</body>
    </html>
  );
}
