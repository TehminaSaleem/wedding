import { couple, weddingDateDisplay, venue } from "@/lib/config";
import Ornament from "@/components/Ornament";

export default function Footer() {
  const initials = `${couple.partnerOne[0]}${couple.partnerTwo[0]}`;

  return (
    <footer className="relative border-t border-line bg-paper-soft/60">
      <div className="h-[3px] bg-sage/90 absolute top-0 left-0 right-0" />

      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <span className="relative inline-flex items-center justify-center w-16 h-16 mb-6">
          <span className="absolute inset-0 rounded-full border border-sage" />
          <span className="absolute inset-[4px] rounded-full border border-sage-soft/50" />
          <span className="relative font-mono text-xs tracking-widest text-sage">
            {initials}
          </span>
        </span>

        <p className="font-display italic text-3xl md:text-4xl text-ink">
          {couple.partnerOne} &amp; {couple.partnerTwo}
        </p>

        <Ornament className="my-6" />

        <p className="eyebrow">{weddingDateDisplay}</p>
        <p className="text-ink-dim text-sm mt-2">{venue.ceremonyName}</p>

        <p className="font-mono text-xs tracking-widest text-sage/80 uppercase mt-10">
          {couple.hashtag}
        </p>
      </div>
    </footer>
  );
}
