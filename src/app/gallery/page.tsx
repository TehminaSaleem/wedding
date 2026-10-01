import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import PageHeader from "@/components/PageHeader";
import { galleryImages, siteCopy } from "@/lib/config";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <div className="pt-40 pb-32">
      <PageHeader
        eyebrow={siteCopy.gallery.eyebrow}
        title={siteCopy.gallery.title}
        subtitle={siteCopy.gallery.subtitle}
      />

      <div className="mx-auto max-w-6xl px-6">
        <Reveal delay={0.15}>
          <Lightbox images={galleryImages} />
        </Reveal>
      </div>
    </div>
  );
}
