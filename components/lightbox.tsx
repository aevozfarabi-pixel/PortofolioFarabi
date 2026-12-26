"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Photo } from "@/lib/series";

// Opens a photo large. Scroll (desktop) or swipe (phone) to move on;
// click outside the photo or press Escape to close.
export default function Lightbox({
  photos,
  start,
  onClose,
}: {
  photos: Photo[];
  start: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
    const slide = scroller.current?.children[start] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "nearest" });
    scroller.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [start]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Photo viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-cream/85 p-0 backdrop-blur-xl backdrop:bg-transparent"
    >
      <div
        ref={scroller}
        tabIndex={-1}
        className="no-scrollbar flex h-full snap-x snap-mandatory overflow-auto outline-none md:flex-col md:snap-y"
      >
        {photos.map((photo) => (
          <div
            key={photo.src}
            onClick={(e) => {
              if (e.target === e.currentTarget) dialog.current?.close();
            }}
            className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center"
          >
            <motion.img
              src={photo.src}
              alt={photo.alt}
              initial={{ opacity: 0.2, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.6, root: scroller }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="max-h-[85dvh] max-w-[85vw] rounded-lg shadow-2xl"
            />
          </div>
        ))}
      </div>
    </dialog>
  );
}
