"use client";

import Link from "next/link";
import { useState } from "react";
import LenticularCard from "@/components/kokonutui/lenticular-card";
import Lightbox from "@/components/lightbox";
import { usePreview } from "@/components/preview";
import SideScroll from "@/components/side-scroll";
import { type Series, series } from "@/lib/series";

// The cover (first photo) shows at rest, in the middle; the second and third
// photos appear when the card turns.
const coverFrames = ({ photos: [cover, second, third] }: Series) =>
  [second ?? cover, cover, third ?? cover].map((photo) => ({
    src: photo.src,
    title: "",
  }));

export default function Home() {
  const { preview } = usePreview();
  const all = preview ? [preview, ...series] : series;
  const photos = all.flatMap((s) => s.photos);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <h1 className="sr-only">Photography by Farabi</h1>

      {/* 1. Many tiny photos */}
      <SideScroll className="grid h-[56svh] grid-flow-col grid-rows-3 items-center gap-3 sm:gap-5">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open ${photo.alt}`}
            className="h-full cursor-pointer snap-start justify-self-center transition-transform duration-300 hover:scale-105"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              className="h-full w-auto max-w-none rounded-md"
            />
          </button>
        ))}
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
