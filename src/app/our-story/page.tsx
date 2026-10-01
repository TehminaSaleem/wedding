import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import { loveStory, siteCopy } from "@/lib/config";

export const metadata: Metadata = { title: "Our Story" };

export default function OurStoryPage() {
  return (
    <div className="pt-40 pb-32">
      <PageHeader
        eyebrow={siteCopy.story.eyebrow}
        title={siteCopy.story.title}
        subtitle={siteCopy.story.subtitle}
      />

      <div className="mx-auto max-w-5xl px-6 relative">
        {/* center spine on desktop */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-line -translate-x-1/2" />

        <div className="flex flex-col gap-24 md:gap-32">
          {loveStory.map((chapter, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={chapter.year}
                className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center relative`}
              >
                <div className={reverse ? "md:order-2" : ""}>
                  <div className="corners relative aspect-[4/5] overflow-hidden shadow-sage-lg">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 40vw, 90vw"
                    />
                  </div>
                </div>

                <Reveal
                  delay={0.15}
                  className={reverse ? "md:order-1 md:text-right" : ""}
                >
                  <div>
                    <p className="numeral text-3xl mb-2">0{i + 1}</p>
                    <p className="font-mono text-sage text-sm tracking-[0.3em] mb-4">
                      {chapter.year}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl text-ink mb-4">
                      {chapter.title}
                    </h2>
                    <p className="text-ink-dim leading-relaxed">
                      {chapter.body}
                    </p>
                  </div>
                </Reveal>

                {/* node on spine */}
                <span className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-sage ring-4 ring-paper" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
