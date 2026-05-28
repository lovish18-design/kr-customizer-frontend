import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CtaBanner, DifferentSection, FeatureGrid, Hero, LeadFormSection, MultiTools, ReadyEasierSection, Workflow } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <MultiTools />
        <DifferentSection />
        <Workflow />
        <ReadyEasierSection />
        <CtaBanner />
        <LeadFormSection />
      </main>
      <Footer />
    </>
  );
}
