const orders = [
  { product: "Cotton T-Shirt", status: "Ready", amount: "$28.00" },
  { product: "Custom Cap", status: "Review", amount: "$18.40" },
  { product: "Canvas Tote", status: "Queued", amount: "$22.10" }
];

export default function DashboardPreview() {
  return (
    <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
      <aside className="rounded-lg bg-ink p-5 text-white">
        <p className="font-bold">KR Dashboard</p>
        <div className="mt-8 space-y-2 text-sm text-white/65">
          {["Overview", "Products", "Orders", "Customers", "Settings"].map((item, index) => (
            <div key={item} className={`rounded-md px-3 py-2 ${index === 0 ? "bg-white text-ink" : "hover:bg-white/10"}`}>
              {item}
            </div>
          ))}
        </div>
      </aside>
      <section className="rounded-lg bg-white p-6 shadow-soft">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-muted">Today</p>
            <h1 className="text-3xl font-bold">Store Overview</h1>
          </div>
          <button className="rounded-md bg-butter px-4 py-2 text-sm font-bold">Export</button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Revenue", "$12,840"],
            ["Orders", "328"],
            ["Conversion", "8.4%"]
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-black/5 bg-mist p-5">
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 overflow-hidden rounded-lg border border-black/5">
          {orders.map((order) => (
            <div key={order.product} className="grid grid-cols-3 border-b border-black/5 px-4 py-4 text-sm last:border-b-0">
              <span className="font-semibold">{order.product}</span>
              <span className="text-muted">{order.status}</span>
              <span className="text-right font-bold">{order.amount}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
