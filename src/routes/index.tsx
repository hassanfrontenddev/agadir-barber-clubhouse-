import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { FootballMoments } from "@/components/site/FootballMoments";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Services } from "@/components/site/Services";
import { SocialMedia } from "@/components/site/SocialMedia";
import { Team } from "@/components/site/Team";
import { Testimonials } from "@/components/site/Testimonials";

const title = "BarberClub Agadir — Barbershop pour hommes à Talborjt";
const description =
  "Coupe homme, skin fade, taille de barbe et rasage traditionnel à Talborjt, Agadir. Noté 4.9/5 par nos clients. Réservation par WhatsApp.";

// No og:image here: the hero photo is served from a relative URL, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <FootballMoments />
        <Team />
        <Testimonials />
        <SocialMedia />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
