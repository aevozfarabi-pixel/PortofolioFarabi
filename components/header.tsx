"use client";

import { ImagePlus, LayoutGrid, Trash2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";
import { GlassButton } from "@/components/kokonutui/liquid-glass-button";
import { usePreview } from "@/components/preview";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const { preview, add, clear } = usePreview();

  // Jumps straight to the series covers, skipping the first side scroll.
  const toSeries = () => {
    const section = document.getElementById("series");
    if (pathname === "/" && section) section.scrollIntoView();
    else router.push("/#series");
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between p-4 sm:p-6">
        <GlassButton
          className="pointer-events-auto font-japanese text-base font-medium"
          lang="ja"
          onClick={() => {
            if (pathname === "/") window.scrollTo(0, 0);
            else router.push("/");
          }}
        >
          ポートフォリオ
        </GlassButton>
        <GlassButton className="pointer-events-auto" onClick={toSeries}>
          <LayoutGrid aria-hidden className="size-[18px]" />
          Series
        </GlassButton>
      </header>

      {/* Temporary test controls */}
      <div className="fixed bottom-4 right-4 z-30 flex gap-2 sm:bottom-6 sm:right-6">
        {preview && (
          <GlassButton aria-label="Clear test photos" onClick={clear}>
            <Trash2 aria-hidden className="size-[18px]" />
          </GlassButton>
        )}
        <GlassButton onClick={() => input.current?.click()}>
          <ImagePlus aria-hidden className="size-[18px]" />
          Try a photo
        </GlassButton>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={async (e) => {
            if (!e.target.files?.length) return;
            await add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
    </>
  );
}
