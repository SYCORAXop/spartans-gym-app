import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Facilities from "@/components/landing/Facilities";
import Equipment from "@/components/landing/Equipment";
import DumbbellSection from "@/components/landing/DumbbellSection";
import Pricing from "@/components/landing/Pricing";
import PersonalTraining from "@/components/landing/PersonalTraining";
import Transformations from "@/components/landing/Transformations";
import Testimonials from "@/components/landing/Testimonials";
import Gallery from "@/components/landing/Gallery";
import Timings from "@/components/landing/Timings";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import WhatsAppFAB from "@/components/landing/WhatsAppFAB";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "SPARTANS Hardcore & Fitness | Premium Gym in Dombivli East",
  description:
    "Dombivli's premium unisex gym. K11-certified trainers, world-class equipment, CrossFit zone, and personal training. Transform your body at SPARTANS Hardcore & Fitness.",
  keywords: [
    "gym in Dombivli",
    "Dombivli East gym",
    "SPARTANS Gym",
    "fitness center Dombivli",
    "CrossFit Dombivli",
    "personal trainer Dombivli",
    "best gym Dombivli",
    "unisex gym Dombivli",
  ],
  openGraph: {
    title: "SPARTANS Hardcore & Fitness",
    description: "Premium unisex gym in Dombivli East. K11-certified trainers. World-class equipment. Your transformation starts here.",
    type: "website",
    locale: "en_IN",
    siteName: "SPARTANS Hardcore & Fitness",
  },
};

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Facilities />
      <Equipment />
      <DumbbellSection />
      <Pricing />
      <PersonalTraining />
      <Transformations />
      <Testimonials />
      <Gallery />
      <Timings />
      <FAQ />
      <Contact />
      <WhatsAppFAB />
      <Footer />
    </main>
  );
}
