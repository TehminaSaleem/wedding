function Diamond() {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      className="mx-6 shrink-0 text-sage"
      aria-hidden="true"
    >
      <path d="M4 0 L8 4 L4 8 L0 4 Z" fill="currentColor" />
    </svg>
  );
}

export default function Marquee({ items }: { items: string[] }) {
  const group = (
    <span className="flex items-center font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-sage whitespace-nowrap">
      {items.map((text, i) => (
        <span key={i} className="flex items-center">
          {text}
          <Diamond />
        </span>
      ))}
    </span>
  );

  return (
    <div className="relative overflow-hidden py-5 bg-paper-soft hairline-double">
      <div className="marquee-track">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i}>{group}</span>
        ))}
      </div>
    </div>
  );
}
