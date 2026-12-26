"use client";

// TEMPORARY: the series made by "Try a photo".
import Gallery from "@/components/gallery";
import { usePreview } from "@/components/preview";

export default function Page() {
  const { preview } = usePreview();
  if (!preview) {
    return (
      <p className="flex h-svh items-center justify-center px-6 text-center">
        No test photos yet. Use “Try a photo” to add some.
      </p>
    );
  }
  return <Gallery series={preview} />;
}
