export default function Ornament({
  className = "",
  tone = "sage",
  align = "center",
}: {
  className?: string;
  tone?: "sage" | "paper";
  align?: "center" | "start";
}) {
  const colorClass = tone === "paper" ? "text-paper/70" : "text-sage-soft";
  const alignClass = align === "start" ? "justify-start" : "justify-center";

  return (
    <div
      className={`flex items-center ${alignClass} gap-4 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 md:w-20 bg-current opacity-70" />
      <svg
        width="34"
        height="20"
        viewBox="0 0 34 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {/* central diamond */}
        <path d="M17 2 L23 10 L17 18 L11 10 Z" />
        {/* leaf sprigs */}
        <path d="M11 10 C6 8, 3 8, 0 10" strokeLinecap="round" />
        <path d="M23 10 C28 8, 31 8, 34 10" strokeLinecap="round" />
        <path d="M8 8 C7 6.5, 7 5.5, 8.5 4.5" strokeLinecap="round" />
        <path d="M26 8 C27 6.5, 27 5.5, 25.5 4.5" strokeLinecap="round" />
      </svg>
      <span className="h-px w-12 md:w-20 bg-current opacity-70" />
    </div>
  );
}
