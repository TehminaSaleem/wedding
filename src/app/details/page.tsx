import Image from "next/image";
import type { Metadata } from "next";
import { MapPin, Clock, Shirt } from "lucide-react";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import {
  schedule,
  venue,
  detailsImage,
  weddingDateDisplay,
  siteCopy,
} from "@/lib/config";

export const metadata: Metadata = { title: "Details" };

export default function DetailsPage() {
  return (
    <div className="pt-24">
      {/* HEADER IMAGE */}
      <section className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={detailsImage}
          alt="Reception table with candlelight"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/25 to-paper" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <Reveal>
            <p className="eyebrow mb-4 text-paper/90">{siteCopy.details.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl text-paper">
              {siteCopy.details.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <Ornament className="mt-7" tone="paper" />
          </Reveal>
        </div>
      </section>

      {/* VENUE CARDS */}
      <section className="mx-auto max-w-5xl px-6 py-24 grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="corners bg-paper-soft/40 p-10 h-full shadow-sage">
            <p className="eyebrow mb-2">Ceremony</p>
            <div className="w-8 h-px bg-sage-soft my-4" />
            <h2 className="font-display text-3xl text-ink mb-6">
              {venue.ceremonyName}
            </h2>
            <div className="space-y-3 text-ink-dim text-sm">
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-sage shrink-0" />
                {venue.ceremonyAddress}
              </p>
              <p className="flex items-center gap-3">
                <Clock size={16} className="text-sage shrink-0" />
                {weddingDateDisplay}, {venue.ceremonyTime}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="corners bg-paper-soft/40 p-10 h-full shadow-sage">
            <p className="eyebrow mb-2">Reception</p>
            <div className="w-8 h-px bg-sage-soft my-4" />
            <h2 className="font-display text-3xl text-ink mb-6">
              {venue.receptionName}
            </h2>
            <div className="space-y-3 text-ink-dim text-sm">
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-sage shrink-0" />
                {venue.receptionAddress}
              </p>
              <p className="flex items-center gap-3">
                <Clock size={16} className="text-sage shrink-0" />
                {venue.receptionTime} onward
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="flex justify-center">
        <Ornament className="max-w-5xl w-full" />
      </div>

      {/* SCHEDULE */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <Reveal>
          <p className="eyebrow mb-4 text-center">{siteCopy.details.scheduleEyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl text-ink mb-16 text-center">
            {siteCopy.details.scheduleTitle}
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {schedule.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="flex gap-6 md:gap-10 py-7 border-b border-line last:border-0 group">
                <div className="flex flex-col items-center shrink-0 w-20 md:w-24">
                  <span className="numeral text-lg">0{i + 1}</span>
                  <span className="font-mono text-sage text-xs mt-1">
                    {item.time}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl text-ink mb-1 group-hover:text-sage transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-ink-dim text-sm">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="flex justify-center">
        <Ornament className="max-w-5xl w-full" />
      </div>

      {/* DRESS CODE */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal>
          <span className="relative inline-flex items-center justify-center w-16 h-16 mb-7">
            <span className="absolute inset-0 rounded-full border border-sage" />
            <span className="absolute inset-[4px] rounded-full border border-sage-soft/50" />
            <Shirt size={20} className="relative text-sage" />
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="eyebrow mb-4">Dress Code</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-4">
            {siteCopy.details.dressCodeTitle}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-ink-dim max-w-md mx-auto">
            {siteCopy.details.dressCodeNote}
          </p>
        </Reveal>
      </section>
    </div>
  );
}
