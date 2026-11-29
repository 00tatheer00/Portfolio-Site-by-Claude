import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "S Tatheer Hussain | Engineer · Educator · System Designer",
  description:
    "S Tatheer Hussain: Senior Software Developer and Visiting Lecturer from Peshawar. Builds scalable systems and has mentored 2,000+ developers.",
  openGraph: {
    title: "S Tatheer Hussain",
    description: "Builds scalable systems. Has mentored 2,000+ developers.",
    images: ["/tatheer.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable} ${sans.variable}`}>
      <body data-mode="build">{children}</body>
    </html>
  );
}
