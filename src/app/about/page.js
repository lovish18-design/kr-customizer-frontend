import PageShell from "@/components/PageShell";
import SectionHeader from "@/components/SectionHeader";
import CustomizerMockup from "@/components/CustomizerMockup";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-cream py-16 sm:py-24">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-olive">About KR Customizer</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">A cleaner product customization workflow for modern stores.</h1>
            <p className="mt-5 text-base leading-7 text-muted">
              KR Customizer helps brands launch customizable products without stitching together multiple tools. The frontend is built to stay responsive, clear, and scalable as new pages are added.
            </p>
          </div>
          <CustomizerMockup />
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="container-page">
          <SectionHeader title="Built for speed, clarity, and conversion" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {["Reusable components", "Responsive layouts", "Conversion-focused UX"].map((item) => (
              <div key={item} className="rounded-lg bg-white p-6 shadow-card">
                <h2 className="font-bold">{item}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">Each section is structured so future Figma screens can be added without rewriting the full app.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
