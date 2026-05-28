export default function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.22em] text-olive">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text ? <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{text}</p> : null}
    </div>
  );
}
