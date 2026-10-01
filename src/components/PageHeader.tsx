import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 text-center mb-20">
      <Reveal>
        <p className="eyebrow mb-5">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="font-display text-5xl md:text-7xl text-ink">
          {title}
        </h1>
      </Reveal>
      <Reveal delay={0.16}>
        <Ornament className="mt-7" />
      </Reveal>
      {subtitle && (
        <Reveal delay={0.22}>
          <p className="mt-7 text-ink-dim leading-relaxed">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
