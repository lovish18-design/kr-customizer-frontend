import IconBadge from "./IconBadge";

export default function FeatureCard({ title, text, icon }) {
  return (
    <article className="rounded-lg border border-black/5 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <IconBadge name={icon} />
      <h3 className="mt-4 text-base font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
    </article>
  );
}
