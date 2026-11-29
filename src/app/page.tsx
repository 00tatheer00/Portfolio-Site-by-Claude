"use client";
import Providers from "@/components/Providers";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import { Credentials, Experience, Footer, Impact, Nav, Research, Services, Stack, Statement } from "@/components/Sections";

export default function Home() {
  return (
    <Providers>
      <Loader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Services />
        <Experience />
        <Impact />
        <Stack />
        <Credentials />
        <Research />
      </main>
      <Footer />
    </Providers>
  );
}
