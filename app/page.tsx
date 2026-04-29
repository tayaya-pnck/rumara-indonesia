import Hero from "@/components/Hero";
import VibeSection from "@/components/VibeSection";
import MenuHighlights from "@/components/MenuHighlights";
import Testimonials, { Footer } from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <VibeSection />
      <MenuHighlights />
      <Testimonials />
      <Footer />
    </main>
  );
}