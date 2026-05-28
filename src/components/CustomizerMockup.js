export default function CustomizerMockup({ product = "shirt", className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-lg border border-black/10 bg-white p-4 shadow-soft ${className}`}>
      <div className="mb-3 flex items-center justify-between text-[11px] text-muted">
        <span className="rounded bg-butter px-2 py-1 font-semibold text-ink">Custom Preview</span>
        <span>4 steps</span>
      </div>

      <div className="grid grid-cols-[44px_1fr_86px] gap-3">
        <div className="space-y-2">
          {["Text", "Image", "Color", "Logo"].map((item) => (
            <div key={item} className="rounded border border-black/5 bg-mist px-2 py-2 text-[10px] text-muted">
              {item}
            </div>
          ))}
        </div>

        <div className="relative grid min-h-52 place-items-center rounded bg-[#f1efe7]">
          <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] shadow-card">Add Text</div>
          <div className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-[10px] shadow-card">Add Photo</div>
          <ProductShape product={product} />
        </div>

        <div className="space-y-3">
          <div className="rounded border border-black/5 p-2">
            <p className="text-[10px] font-semibold">Colors</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {["#efe4c3", "#1f2937", "#64748b", "#8b5a2b", "#f97316"].map((color) => (
                <span key={color} className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: color }} />
              ))}
            </div>
          </div>
          <div className="rounded border border-black/5 p-2">
            <p className="text-[10px] font-semibold">Product</p>
            <div className="mt-2 h-8 rounded bg-mist" />
            <div className="mt-2 h-8 rounded bg-mist" />
          </div>
          <button className="w-full rounded bg-butter py-2 text-[10px] font-bold">Start Free</button>
        </div>
      </div>
    </div>
  );
}

function ProductShape({ product }) {
  if (product === "cap") {
    return (
      <div className="relative h-32 w-48">
        <div className="absolute left-8 top-8 h-24 w-32 rounded-t-[70px] bg-[#1e3a5f] shadow-card" />
        <div className="absolute bottom-0 left-20 h-8 w-28 rounded-r-full bg-[#243b5a]" />
        <span className="absolute left-24 top-16 text-3xl font-bold text-white">A</span>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-40 animate-floaty">
      <div className="absolute left-10 top-0 h-12 w-20 rounded-t-full bg-[#a7d8ee]" />
      <div className="absolute left-4 top-10 h-24 w-32 rounded-b-2xl bg-[#9bd3e9] shadow-card" />
      <div className="absolute left-0 top-12 h-20 w-10 -rotate-12 rounded-xl bg-[#8bc6df]" />
      <div className="absolute right-0 top-12 h-20 w-10 rotate-12 rounded-xl bg-[#8bc6df]" />
      <span className="absolute left-14 top-20 text-xl font-bold text-white">KR</span>
    </div>
  );
}
