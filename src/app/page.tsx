"use client";
import Providers from "@/components/Providers";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import WebMCP from "@/components/WebMCP";
import { Trusted, Faq, ContactForm, FloatWhatsApp } from "@/components/Conversion";
import { Credentials, Experience, Footer, Impact, Nav, Research, Services, Stack, Statement } from "@/components/Sections";

export default function Home() {
  return (
    <Providers>
      <Loader />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Trusted />
        <Statement />
        <Services />
        <Experience />
        <Impact />
        <Stack />
        <Credentials />
        <Research />
        <Faq />
        <ContactForm />
      </main>
      <FloatWhatsApp />
      <WebMCP />
      <Footer />
    </Providers>
  );
}
