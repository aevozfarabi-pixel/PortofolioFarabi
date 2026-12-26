import { notFound } from "next/navigation";
import Gallery from "@/components/gallery";
import { series } from "@/lib/series";

export const generateStaticParams = () => series.map(({ slug }) => ({ slug }));

export default async function Page({ params }: PageProps<"/series/[slug]">) {
  const { slug } = await params;
  const found = series.find((s) => s.slug === slug);
  if (!found) notFound();
  return <Gallery series={found} />;
}
