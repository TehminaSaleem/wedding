import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookHeart, Images, MapPin, MailCheck } from "lucide-react";
import Marquee from "@/components/Marquee";
import Countdown from "@/components/Countdown";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import {
  couple,
  weddingDateDisplay,
  venue,
  heroImage,
  loveStory,
  siteCopy,
  storyBannerImage,
} from "@/lib/config";

export default function Home() {
  return (
    <>
      {/* HERO — a photo backdrop with a pressed invitation card floating over it */}
      <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink">
        <Image
          src={heroImage}
          alt={`${couple.partnerOne} and ${couple.partnerTwo}`}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/10 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          <Reveal delay={0.1}>
            <div className="corners bg-paper/90 backdrop-blur-sm shadow-sage-lg px-8 py-12 md:px-20 md:py-16 text-center max-w-2xl">
              <p className="eyebrow mb-6">{siteCopy.home.invitation}</p>

              <h1 className="font-display text-[10vw] leading-[0.9] sm:text-[13vw] md:text-[5.5rem] text-ink">
                {couple.partnerOne}
                <span className="italic text-sage mx-2 md:mx-4">&amp;</span>
                {couple.partnerTwo}
              </h1>

              <Ornament className="my-7" />

              <p className="font-mono text-[0.6rem] sm:text-xs md:text-sm tracking-[0.12em] sm:tracking-[0.2em] uppercase text-ink-dim">
                {weddingDateDisplay}
              </p>
              <p className="font-mono text-[0.6rem] sm:text-xs md:text-sm tracking-[0.12em] sm:tracking-[0.2em] uppercase text-ink-dim mt-1">
                {venue.ceremonyName}
              </p>

              <Link
                href="/rsvp"
                className="group inline-flex items-center gap-2 mt-9 border border-sage text-sage px-8 py-3 eyebrow hover:bg-sage hover:text-paper transition-colors"
              >
                Reserve Your Seat
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "Save the Date",
          weddingDateDisplay,
          venue.ceremonyName,
        ]}
      />

      {/* WELCOME + COUNTDOWN */}
      <section className="mx-auto max-w-4xl px-6 py-24 md:py-32 text-center">
        <Reveal>
          <p className="eyebrow mb-6">The Invitation</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display text-2xl md:text-4xl leading-snug text-ink">
            {siteCopy.home.welcome}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <Ornament className="my-10" />
        </Reveal>

        <Reveal delay={0.24}>
          <p className="text-ink-dim max-w-xl mx-auto">
            {siteCopy.home.welcomeFollowUp}
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-16 flex justify-center">
            <Countdown />
          </div>
        </Reveal>
      </section>

      <div className="hairline max-w-6xl mx-auto" />

      {/* STORY PREVIEW STRIP */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">{siteCopy.home.storyEyebrow}</p>
              <h2 className="font-display text-4xl md:text-5xl text-ink">
                {siteCopy.home.storyTitle}
              </h2>
            </div>
            <Link
              href="/our-story"
              className="group eyebrow text-ink-dim hover:text-sage transition-colors inline-flex items-center gap-2"
            >
              {siteCopy.home.storyLink}
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {loveStory.map((chapter, i) => (
            <div key={chapter.year} className="group relative">
              <div className="relative aspect-[3/4] overflow-hidden shadow-sage group-hover:shadow-sage-lg transition-shadow duration-500">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  className="story-card-image object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute top-4 left-4 numeral text-2xl text-paper/80">
                  0{i + 1}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-mono text-[0.65rem] text-sage tracking-widest">
                    {chapter.year}
                  </p>
                  <p className="font-display text-lg text-paper">
                    {chapter.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-16 md:mt-24 aspect-[16/8] md:aspect-[16/6] overflow-hidden shadow-sage-lg">
          <Image
            src={storyBannerImage}
            alt="The couple together by the sea at sunset"
            fill
            className="story-banner-image object-cover"
            sizes="(min-width: 1152px) 1152px, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
        </div>
      </section>

      <div className="hairline max-w-6xl mx-auto" />

      {/* QUICK LINKS */}
      <section className="mx-auto max-w-4xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="eyebrow text-center mb-3">Find Your Way</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl text-ink text-center mb-16">
            Explore the Day
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              href: "/details",
              icon: MapPin,
              title: "Ceremony & Reception",
              body: siteCopy.home.detailsCard,
            },
            {
              href: "/gallery",
              icon: Images,
              title: "Gallery",
              body: siteCopy.home.galleryCard,
            },
            {
              href: "/rsvp",
              icon: MailCheck,
              title: "RSVP",
              body: siteCopy.home.rsvpCard,
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.href} delay={i * 0.1}>
                <Link
                  href={card.href}
                  className="group corners block bg-paper-soft/40 p-10 h-full hover:bg-paper-soft/70 hover:shadow-sage transition-all"
                >
                  <Icon size={22} className="text-sage mb-6" />
                  <p className="font-display text-2xl text-ink mb-3">
                    {card.title}
                  </p>
                  <p className="text-ink-dim text-sm mb-7 leading-relaxed">
                    {card.body}
                  </p>
                  <span className="eyebrow text-sage inline-flex items-center gap-2">
                    Explore
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="flex items-center justify-center gap-2 mt-14 text-ink-dim">
            <BookHeart size={16} className="text-sage" />
            <p className="text-sm">
              With love, {couple.partnerOne} &amp; {couple.partnerTwo}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
