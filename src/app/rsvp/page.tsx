import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import RsvpForm from "@/components/RsvpForm";
import { rsvpImage, rsvpDeadline, registryNote } from "@/lib/config";

export const metadata: Metadata = { title: "RSVP" };

export default function RsvpPage() {
  return (
    <div className="pt-24 grid lg:grid-cols-2 min-h-screen">
      {/* IMAGE SIDE */}
      <div className="relative h-64 lg:h-auto order-2 lg:order-1">
        <Image
          src={rsvpImage}
          alt="Silhouette at dusk"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-ink/50 via-ink/10 to-transparent" />
      </div>

      {/* FORM SIDE */}
      <div className="order-1 lg:order-2 px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24 flex flex-col justify-center">
        <Reveal>
          <p className="eyebrow mb-4">Kindly Reply</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="font-display text-5xl md:text-6xl text-ink mb-3">
            RSVP
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <Ornament className="mb-7" align="start" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-ink-dim mb-12 max-w-md">
            Please respond by {rsvpDeadline}. {registryNote}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <RsvpForm />
        </Reveal>
      </div>
    </div>
  );
}
