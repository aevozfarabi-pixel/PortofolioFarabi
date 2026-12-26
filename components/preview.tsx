"use client";

// TEMPORARY "Try a photo" feature. To delete it: remove this file,
// app/series/preview, and the lines that use usePreview.
// Photos stay in the browser's memory and are never uploaded.

import { createContext, useContext, useState } from "react";
import type { Series } from "@/lib/series";

type Preview = {
  preview: Series | null;
  add: (files: FileList) => Promise<void>;
  clear: () => void;
};

const Context = createContext<Preview | null>(null);

export const usePreview = () => useContext(Context)!;

export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const [preview, setPreview] = useState<Series | null>(null);

  const add = async (files: FileList) => {
    const loaded = await Promise.all(
      Array.from(files).map(async (file) => {
        const src = URL.createObjectURL(file);
        const img = new Image();
        img.src = src;
        try {
          await img.decode();
        } catch {
          URL.revokeObjectURL(src);
          return null;
        }
        return { src, width: img.naturalWidth, height: img.naturalHeight, alt: file.name };
      })
    );
    const photos = loaded.filter((p) => p !== null);
    if (!photos.length) return;
    setPreview((old) => ({
      slug: "preview",
      title: "Test photos",
      description: "Only visible to you. Gone on refresh.",
      photos: [...(old?.photos ?? []), ...photos],
    }));
  };

  const clear = () => {
    preview?.photos.forEach((p) => URL.revokeObjectURL(p.src));
    setPreview(null);
  };

  return <Context value={{ preview, add, clear }}>{children}</Context>;
}
