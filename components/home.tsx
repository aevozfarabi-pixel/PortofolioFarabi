"use client";

import Link from "next/link";
import { useState } from "react";
import LenticularCard from "@/components/kokonutui/lenticular-card";
import Lightbox from "@/components/lightbox";
import { usePreview } from "@/components/preview";
import PhotoWall from "@/components/photo-wall";
import SideScroll from "@/components/side-scroll";
import { type Series, series } from "@/lib/series";

// The cover (first photo) shows at rest, in the middle; the second and third
// photos appear when the card turns.
const coverFrames = ({ photos: [cover, second, third] }: Series) =>
  [second ?? cover, cover, third ?? cover].map((photo) => ({
    src: photo.src,
    title: "",
  }));

// One photo from each series in turn, so the wall mixes subjects and colours.
const interleave = (list: Series[]) =>
  Array.from({ length: Math.max(...list.map((s) => s.photos.length)) }, (_, i) =>
    list.flatMap((s) => s.photos[i] ?? [])
  ).flat();

export default function Home() {
  const { preview } = usePreview();
  const all = preview ? [preview, ...series] : series;
  const photos = interleave(all);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <h1 className="sr-only">Photography by Farabi</h1>

      {/* 1. Many tiny photos */}
      <SideScroll>
        <PhotoWall photos={photos} onOpen={setOpen} />
      </SideScroll>

      {/* 2. Series covers, one large photo each */}
      <SideScroll id="series" className="flex gap-[6vw]">
        {all.map((s) => (
          <Link
            key={s.slug}
            href={`/series/${s.slug}`}
            aria-label={`${s.title}, ${s.photos.length} photos`}
            className="block h-[68svh] w-[82vw] shrink-0 snap-center md:w-[72vw]"
          >
            <LenticularCard cover caption={s.title} frames={coverFrames(s)} />
          </Link>
        ))}
      </SideScroll>

      {open !== null && (
        <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
