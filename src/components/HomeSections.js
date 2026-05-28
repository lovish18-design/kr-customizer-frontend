import CustomizerMockup from "./CustomizerMockup";
import SectionHeader from "./SectionHeader";
import { benefits } from "@/lib/content";
import InteractiveHero from "./InteractiveHero";
import Button from "./Button";

const imageSections = {
  hero: {
    src: "/assets/section-01-hero.png",
    alt: "KR Customizer hero section",
    hotspots: [
      { href: "/register", label: "Start Free Trial", className: "left-[8.5%] top-[83.5%] h-[9%] w-[12.5%]" },
      { href: "/contact", label: "See Live Demo", className: "left-[22.5%] top-[83.5%] h-[9%] w-[11.8%]" }
    ],
    mobileActions: [
      { href: "/register", label: "Start Free Trial" },
      { href: "/contact", label: "See Live Demo" }
    ]
  },
  features: {
    src: "/assets/section-02-features.png",
    alt: "Why companies are moving to KR Customizer"
  },
  tools: {
    src: "/assets/section-03-multiple-tools.png",
    alt: "Why use multiple tools section"
  },
  different: {
    src: "/assets/section-04-different.png",
    alt: "What makes KR Customizer different from Zakeke",
    hotspots: [
      { href: "/contact", label: "See it in action", className: "left-[8.2%] top-[55%] h-[7%] w-[13%]" },
      { href: "/register", label: "Add to Store", className: "left-[57%] top-[30%] h-[5%] w-[11%]" }
    ],
    mobileActions: [
      { href: "/contact", label: "See it in action" },
      { href: "/register", label: "Add to Store" }
    ]
  },
  workflow: {
    src: "/assets/section-05-workflow.png",
    alt: "How KR Customizer works"
  },
  ready: {
    src: "/assets/section-06-ready-easier.png",
    alt: "Ready for something easier section"
  },
  lead: {
    src: "/assets/section-07-lead-form.png",
    alt: "Ready to transform customization workflow",
    hotspots: [
      { href: "/register", label: "Start Free Trial", className: "left-[63.5%] top-[73%] h-[9%] w-[25.5%]" }
    ],
    mobileActions: [
      { href: "/register", label: "Start Free Trial" }
    ]
  }
};

export function ImageSection({ name, className = "" }) {
  const image = imageSections[name];

  return (
    <section className={`bg-cream ${className}`}>
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden">
        <img src={image.src} alt={image.alt} className="h-auto w-full" />
        {image.hotspots?.map((hotspot) => (
          <a
            key={`${name}-${hotspot.label}`}
            href={hotspot.href}
            aria-label={hotspot.label}
            className={`absolute hidden rounded-md transition hover:bg-butter/10 focus:bg-butter/10 focus:outline-none focus:ring-4 focus:ring-butter/40 sm:block ${hotspot.className}`}
          />
        ))}
      </div>
      {image.mobileActions ? (
        <div className="container-page flex flex-col gap-3 bg-cream py-4 sm:hidden">
          {image.mobileActions.map((action) => (
            <Button key={action.label} href={action.href} className="w-full">
              {action.label}
            </Button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function Hero() {
  return <InteractiveHero />;
}

export function FeatureGrid() {
  return <ImageSection name="features" />;
}

export function MultiTools() {
  return <ImageSection name="tools" />;
}

export function DifferentSection() {
  return <ImageSection name="different" />;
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
  return <ImageSection name="workflow" />;
}

export function ReadyEasierSection() {
  return <ImageSection name="ready" />;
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
    <section className="bg-cream py-12">
      <div className="relative mx-auto w-full max-w-[1192px] overflow-hidden rounded-[28px] shadow-soft sm:w-[calc(100%-32px)] lg:rounded-[40px]">
        <img
          src="/assets/cta-banner.png"
          alt="Ready to get started with KR Customizer"
          className="h-auto w-full"
        />
        <a
          href="/register"
          aria-label="Start Your Free Trial Now"
          className="absolute left-[24.7%] top-[65.4%] hidden h-[17.8%] w-[26.5%] rounded-xl transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/40 sm:block"
        />
        <a
          href="/contact"
          aria-label="Book a Demo Today"
          className="absolute left-[53.2%] top-[65.4%] hidden h-[17.8%] w-[22%] rounded-xl transition hover:bg-butter/10 focus:outline-none focus:ring-4 focus:ring-white/40 sm:block"
        />
      </div>
      <div className="container-page flex flex-col gap-3 pt-4 sm:hidden">
        <Button href="/register" className="w-full">Start Your Free Trial Now</Button>
        <Button href="/contact" variant="outline" className="w-full">Book a Demo Today</Button>
      </div>
    </section>
  );
}

export function LeadFormSection() {
  return <ImageSection name="lead" />;
}
