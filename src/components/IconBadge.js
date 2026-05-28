const icons = {
  bolt: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  box: "M4 7l8-4 8 4-8 4-8-4Zm0 3v7l8 4v-7l-8-4Zm16 0-8 4v7l8-4v-7Z",
  wand: "M4 20 20 4M15 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3ZM6 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  plug: "M8 2v5M16 2v5M6 7h12v4a6 6 0 0 1-12 0V7Zm6 10v5",
  coin: "M12 4c4.4 0 8 1.8 8 4s-3.6 4-8 4-8-1.8-8-4 3.6-4 8-4Zm-8 8c0 2.2 3.6 4 8 4s8-1.8 8-4M4 16c0 2.2 3.6 4 8 4s8-1.8 8-4"
};

export default function IconBadge({ name = "bolt", className = "" }) {
  return (
    <span className={`inline-grid h-9 w-9 place-items-center rounded-full bg-butter text-ink ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={icons[name] || icons.bolt} />
      </svg>
    </span>
  );
}
