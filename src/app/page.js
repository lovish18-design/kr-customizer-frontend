import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Benefits, CtaBanner, FeatureGrid, Hero, LeadFormSection, MultiTools, PrintOnDemand, Workflow } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <MultiTools />
        <PrintOnDemand />
        <Workflow />
        <Benefits />
        <CtaBanner />
        <LeadFormSection />
      </main>
      <Footer />
    </>
  );
}
