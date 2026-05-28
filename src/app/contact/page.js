import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-olive">Contact</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Book a demo or ask about your product workflow.</h1>
            <p className="mt-5 text-base leading-7 text-muted">Tell us what you want to customize and we will map the frontend flow around your store.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
