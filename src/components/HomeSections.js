import Button from "./Button";
import CustomizerMockup from "./CustomizerMockup";
import FeatureCard from "./FeatureCard";
import SectionHeader from "./SectionHeader";
import { benefits, featureCards, processSteps } from "@/lib/content";

export function Hero() {
  return (
    <section className="bg-[#fbf8f1] py-14 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="animate-reveal">
          <span className="inline-flex rounded-full bg-butter/25 px-3 py-1 text-xs font-bold text-olive">For custom product stores</span>
          <h1 className="mt-5 max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Think Zakeke is your only choice? See what KR Customizer can do.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            A responsive product customization platform for print-on-demand brands, local stores, and growing e-commerce teams.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/register">Start Free Trial</Button>
            <Button href="/contact" variant="outline">Book a Demo</Button>
          </div>
        </div>
        <CustomizerMockup className="animate-reveal" />
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader title="Why Are More Companies Moving From Zakeke to KR Customizer?" text="A cleaner workflow for teams that want speed, control, and simple product personalization." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function MultiTools() {
  return (
    <section className="bg-[#fff9fb] py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader title="Why Use Multiple Tools?" text="When one platform powers your store, preview, and production flow." />
        <div className="relative mx-auto mt-10 max-w-3xl rounded-lg bg-white p-4 shadow-soft">
          <div className="soft-grid grid min-h-72 place-items-center rounded-md bg-[#ece8df] p-5">
            <div className="rounded-lg bg-ink p-3 shadow-soft">
              <CustomizerMockup className="w-full max-w-xl shadow-none" />
            </div>
          </div>
          {["Upload Product Configurator", "Add Text", "On Demand Customizer", "Shared Product Configurator", "Product Personalizer"].map((tag, index) => (
            <span key={tag} className={`absolute hidden rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-card sm:block ${index % 2 ? "right-0" : "left-0"} ${index < 2 ? "top-12" : index < 4 ? "top-1/2" : "bottom-10"}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrintOnDemand() {
  return (
    <section className="bg-[#fff8fc] py-16 sm:py-20">
      <div className="container-page space-y-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Print on Demand in Canada - your store, your way with KR Customizer</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Create and sell custom products without managing inventory. KR Customizer helps merchants design, preview, approve, and fulfill products from one focused workflow.
            </p>
            <Button href="/register" className="mt-6">Start your custom store</Button>
          </div>
          <CustomizerMockup product="cap" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="mx-auto grid h-72 w-72 place-items-center rounded-full bg-butter/30">
            <div className="h-56 w-44 rounded-t-full bg-[#f0d7c8] shadow-card">
              <div className="mx-auto mt-16 h-16 w-16 rounded-full bg-[#f8c2a5]" />
              <div className="mx-auto mt-5 h-20 w-32 rounded-t-3xl bg-[#1f3b62]" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">What is Print on Demand?</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Print on demand lets a customer personalize a product online. Once ordered, the design is produced and shipped without the seller stocking every size, color, or variation.
            </p>
            <Button href="/about" variant="outline" className="mt-6">Learn more</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader title="How KR Customizer Works" text="Simple steps. Powerful results." />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step} className="rounded-lg border border-black/5 bg-white p-6 shadow-card">
              <p className="text-3xl font-black text-black/10">0{index + 1}</p>
              <h3 className="mt-4 font-bold">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Keep every part of the setup clear for store owners and shoppers.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="bg-[#fff8fc] py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader title="Why More Canadian Brands Trust KR Customizer" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <div key={benefit} className="rounded-lg border border-black/5 bg-white p-5 text-center shadow-card">
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-butter font-bold">✓</span>
              <p className="mt-3 text-sm font-bold">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-cream py-14">
      <div className="container-page rounded-lg bg-olive px-6 py-12 text-center text-white shadow-soft">
        <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/80">
          Bring your first product online with a cleaner setup, responsive design, and reusable frontend foundation.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/register" variant="dark">Start your free trial now</Button>
          <Button href="/contact" variant="outline">Book a demo today</Button>
        </div>
      </div>
    </section>
  );
}

export function LeadFormSection() {
  return (
    <section className="bg-gradient-to-br from-[#e7e7e0] to-[#f8f8f4] py-16 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-olive shadow-card">AI Optimized</span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight">Ready to transform Your Customization Workflow?</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            Elevate your e-commerce presence with a design experience customers can understand instantly.
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-soft">
          <p className="text-sm font-bold">Start Your Journey</p>
          <div className="mt-4 space-y-3">
            {["Full name", "Email address", "Website URL"].map((label) => (
              <input key={label} className="h-11 w-full rounded-md border border-black/10 px-3 text-sm outline-none transition focus:border-butter focus:ring-4 focus:ring-butter/20" placeholder={label} />
            ))}
          </div>
          <Button className="mt-4 w-full" variant="dark">Start Free Trial</Button>
        </div>
      </div>
    </section>
  );
}
