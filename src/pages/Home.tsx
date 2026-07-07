import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MenuSection } from "@/components/MenuSection";
import { Gallery } from "@/components/Gallery";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Statistics } from "@/components/Statistics";
import { Reviews } from "@/components/Reviews";
import { ContactLocation } from "@/components/ContactLocation";
import { Footer } from "@/components/Footer";
import { FloatingUI } from "@/components/FloatingUI";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <MenuSection />
        <Gallery />
        <Statistics />
        <Reviews />
        <ContactLocation />
      </main>
      <Footer />
      <FloatingUI />
    </div>
  );
}
