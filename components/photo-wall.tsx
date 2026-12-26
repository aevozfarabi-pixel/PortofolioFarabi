"use client";

import type { Photo } from "@/lib/series";

// A gallery wall: small prints at different heights with room to breathe.
// Positions are in svh (percent of the screen height), so the composition
// keeps its shape on any screen. Each print fits inside its box, uncropped.
// The pattern of eight repeats to the right. y stays between 13 and 84,
// which keeps the glass buttons clear.
const WALL = [
  // x, y, width, height
  [0, 32, 26, 32],
  [31, 14, 17, 19],
  [36, 60, 22, 21],
  [54, 28, 15, 22],
  [75, 15, 24, 24],
  [73, 66, 16, 18],
  [97, 46, 24, 28],
  [107, 15, 14, 18],
] as const;
const REPEAT = 130; // width of one pattern

export default function PhotoWall({
  photos,
  onOpen,
}: {
  photos: Photo[];
  onOpen: (index: number) => void;
}) {
  const spots = photos.map((_, i) => {
    const [x, y, width, height] = WALL[i % WALL.length];
    return { x: x + Math.floor(i / WALL.length) * REPEAT, y, width, height };
  });
  const end = Math.max(0, ...spots.map((s) => s.x + s.width));

  return (
    <div className="relative h-svh" style={{ width: `${end}svh` }}>
      {photos.map((photo, i) => {
        const { x, y, width, height } = spots[i];
        return (
          <div
            key={photo.src}
            className="pointer-events-none absolute flex items-center justify-center"
            style={{
              left: `${x}svh`,
              top: `${y}svh`,
              width: `${width}svh`,
              height: `${height}svh`,
            }}
          >
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Open ${photo.alt}`}
              className="pointer-events-auto max-h-full max-w-full cursor-pointer transition-opacity duration-150 hover:opacity-80"
              style={{
                aspectRatio: photo.width / photo.height,
                // The longer side of the photo fills its side of the box.
                ...(photo.width / photo.height > width / height
                  ? { width: "100%" }
                  : { height: "100%" }),
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt="" decoding="async" className="size-full rounded-[4px]" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
