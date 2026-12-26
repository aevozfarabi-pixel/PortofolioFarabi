import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-jp";
import "./globals.css";
import HalftoneBackground from "@/components/kokonutui/halftone-background";
import { PreviewProvider } from "@/components/preview";
import Header from "@/components/header";
import ScrollSteps from "@/components/scroll-steps";

export const metadata: Metadata = {
  title: "Farabi",
  description: "Photography by Farabi",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <HalftoneBackground className="pointer-events-none fixed inset-0 -z-10 min-h-0 bg-cream" />
        <PreviewProvider>
          <Header />
          <ScrollSteps />
          <main>{children}</main>
        </PreviewProvider>
      </body>
    </html>
  );
}
