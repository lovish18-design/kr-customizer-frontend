"use client";

import { useState } from "react";
import Button from "./Button";

const actions = {
  image: {
    title: "Image added",
    text: "Upload artwork, logos, photos, and product graphics directly into the preview.",
    preview: "Brand logo uploaded"
  },
  color: {
    title: "Color selected",
    text: "Customers can switch fabric and print colors instantly before checkout.",
    preview: "Sky blue active"
  },
  text: {
    title: "Text layer added",
    text: "Personal names, slogans, and notes can be placed on the product preview.",
    preview: "Your Design Here..."
  },
  pattern: {
    title: "Pattern applied",
    text: "Patterns and textures can be tested live with no extra design tool.",
    preview: "Chevron pattern active"
  }
};

const hotspots = [
  { key: "image", label: "Add Image", className: "left-[53.2%] top-[31.6%] h-[8.8%] w-[10.5%]" },
  { key: "color", label: "Add Color", className: "left-[80.5%] top-[24.2%] h-[14.2%] w-[14.8%]" },
  { key: "text", label: "Add Text", className: "left-[82%] top-[53.5%] h-[15.2%] w-[13.2%]" },
  { key: "pattern", label: "Add Pattern", className: "left-[62.6%] top-[70%] h-[9.2%] w-[16.4%]" }
];

const colors = [
  { name: "Sand", value: "#d8d1c5" },
  { name: "Grey", value: "#8f9297" },
  { name: "Sky", value: "#9ed8ea" },
  { name: "Slate", value: "#5d6470" },
  { name: "Clay", value: "#a06d58" }
];

const patterns = [
  { name: "Zigzag", className: "bg-[repeating-linear-gradient(135deg,#111827_0_5px,#ffffff_5px_10px)]" },
  { name: "Waves", className: "bg-[radial-gradient(circle_at_30%_30%,#6b7280_0_3px,transparent_4px),#d1d5db]" },
  { name: "Camo", className: "bg-[linear-gradient(135deg,#44512f,#889063_45%,#3f4631)]" },
  { name: "Lines", className: "bg-[repeating-linear-gradient(90deg,#111827_0_4px,#f8fafc_4px_8px)]" }
];

export default function InteractiveHero() {
  const [active, setActive] = useState(null);
  const [selectedColor, setSelectedColor] = useState(colors[2]);
  const [selectedPattern, setSelectedPattern] = useState(patterns[0]);
  const [customText, setCustomText] = useState("KR");
  const selected = active ? actions[active] : null;

  return (
    <section className="bg-cream">
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden">
        <img src="/assets/section-01-hero.png" alt="KR Customizer hero section" className="h-auto w-full" />

        <div className="pointer-events-none absolute left-[65.4%] top-[32%] hidden h-[26%] w-[12.8%] overflow-hidden rounded-[45%] opacity-80 mix-blend-multiply transition sm:block">
          <div className="h-full w-full" style={{ backgroundColor: selectedColor.value }} />
          {active === "pattern" ? <div className={`absolute inset-0 opacity-45 ${selectedPattern.className}`} /> : null}
        </div>

        {active === "image" ? (
          <div className="pointer-events-none absolute left-[68.7%] top-[42.8%] hidden h-10 w-10 place-items-center rounded-lg bg-white/90 text-xs font-black text-olive shadow-card sm:grid">
            KR
          </div>
        ) : null}

        {active === "text" ? (
          <div className="pointer-events-none absolute left-[65.8%] top-[52.8%] hidden w-[12%] rounded-full bg-white/80 px-2 py-1 text-center text-[11px] font-bold text-ink shadow-card sm:block">
            {customText || "Your Text"}
          </div>
        ) : null}

        <a
          href="/register"
          aria-label="Start Free Trial"
          className="absolute left-[8.5%] top-[83.5%] hidden h-[9%] w-[12.5%] rounded-md transition hover:bg-butter/15 focus:outline-none focus:ring-4 focus:ring-butter/40 sm:block"
        />
        <a
          href="/contact"
          aria-label="See Live Demo"
          className="absolute left-[22.5%] top-[83.5%] hidden h-[9%] w-[11.8%] rounded-md transition hover:bg-black/5 focus:outline-none focus:ring-4 focus:ring-butter/40 sm:block"
        />

        {hotspots.map((hotspot) => (
          <button
            key={hotspot.key}
            type="button"
            aria-label={hotspot.label}
            onClick={() => setActive(hotspot.key)}
            className={`absolute hidden rounded-xl border border-transparent transition duration-200 hover:border-butter/80 hover:bg-butter/15 focus:border-butter focus:outline-none focus:ring-4 focus:ring-butter/30 sm:block ${hotspot.className}`}
          />
        ))}

        {selected ? (
          <div className="absolute bottom-[8%] right-[5%] hidden w-[286px] rounded-2xl border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur-md lg:block">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-ink">{selected.title}</p>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-butter px-2 py-1 text-[10px] font-bold uppercase text-ink">Live</span>
                <button type="button" onClick={() => setActive(null)} className="grid h-6 w-6 place-items-center rounded-full bg-mist text-xs font-bold text-muted hover:text-ink">
                  x
                </button>
              </div>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted">{selected.text}</p>
            <div className="mt-4 rounded-lg bg-mist p-3">
              <p className="text-[11px] font-bold text-ink">{selected.preview}</p>

              {active === "color" ? (
                <div className="mt-3 flex gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      aria-label={`Select ${color.name}`}
                      onClick={() => setSelectedColor(color)}
                      className={`h-7 w-7 rounded-full border-2 transition hover:scale-110 ${selectedColor.name === color.name ? "border-ink" : "border-white"}`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              ) : null}

              {active === "pattern" ? (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {patterns.map((pattern) => (
                    <button
                      key={pattern.name}
                      type="button"
                      aria-label={`Select ${pattern.name}`}
                      onClick={() => setSelectedPattern(pattern)}
                      className={`h-9 rounded-md border-2 transition hover:scale-105 ${selectedPattern.name === pattern.name ? "border-ink" : "border-white"} ${pattern.className}`}
                    />
                  ))}
                </div>
              ) : null}

              {active === "text" ? (
                <input
                  value={customText}
                  onChange={(event) => setCustomText(event.target.value)}
                  className="mt-3 h-10 w-full rounded-md border border-black/10 bg-white px-3 text-xs outline-none focus:border-butter focus:ring-4 focus:ring-butter/20"
                  placeholder="Type your text"
                  maxLength={14}
                />
              ) : null}

              {active === "image" ? (
                <button type="button" className="mt-3 w-full rounded-md bg-butter px-3 py-2 text-xs font-bold text-ink">
                  Logo placed on preview
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="container-page grid gap-3 bg-cream py-4 sm:hidden">
        <Button href="/register" className="w-full">Start Free Trial</Button>
        <Button href="/contact" variant="outline" className="w-full">See Live Demo</Button>
        <div className="grid grid-cols-2 gap-2">
          {hotspots.map((hotspot) => (
            <button
              key={hotspot.key}
              type="button"
              onClick={() => setActive(hotspot.key)}
              className="rounded-md border border-black/10 bg-white px-3 py-3 text-sm font-semibold shadow-card"
            >
              {hotspot.label}
            </button>
          ))}
        </div>
        {selected ? (
          <div className="rounded-md bg-mist px-4 py-3 text-sm text-muted">
            <p>{selected.text}</p>
            {active === "color" ? (
              <div className="mt-3 flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className="h-8 w-8 rounded-full border-2 border-white"
                    style={{ backgroundColor: color.value }}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
