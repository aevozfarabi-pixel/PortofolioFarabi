"use client";

import { useState } from "react";
import Lightbox from "@/components/lightbox";
import SideScroll from "@/components/side-scroll";
import type { Series } from "@/lib/series";

export default function Gallery({ series }: { series: Series }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <SideScroll className="flex items-center gap-5 sm:gap-10">
        <div className="w-[70vw] shrink-0 snap-center sm:w-80">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{series.title}</h1>
          <p className="mt-3 text-neutral-600">{series.description}</p>
        </div>
        {series.photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open ${photo.alt}`}
            className="shrink-0 cursor-pointer snap-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              className="h-auto max-h-[68svh] w-auto max-w-[82vw] rounded-xl md:h-[68svh] md:max-h-none md:max-w-none"
            />
          </button>
        ))}
      </SideScroll>
      {open !== null && (
        <Lightbox photos={series.photos} start={open} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
