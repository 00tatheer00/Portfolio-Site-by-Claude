"use client";
import { useState } from "react";
import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import { About, Journey, Marquee, Research, Stack, Wins } from "@/components/Sections";
import { Contact, Nav, Palette, Terminal } from "@/components/Interactive";

export default function Home() {
  const [pal, setPal] = useState(false);
  return (
    <Providers>
      <Preloader />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav onPalette={() => setPal(true)} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Journey />
        <Stack />
        <Wins />
        <Research />
        <Terminal />
        <Contact />
      </main>
      <Palette open={pal} setOpen={setPal} />
    </Providers>
  );
}
