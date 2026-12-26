"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

// Desktop: scrolling down moves the row sideways while it stays in place.
// Phones and touch screens: an ordinary swipe row.
const QUERY = "(hover: hover) and (pointer: fine)";

const subscribe = (change: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};

export default function SideScroll({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [{ distance, top }, setSize] = useState({ distance: 0, top: 0 });
  const { scrollY } = useScroll();
  const x = useTransform(
    () => -Math.min(Math.max(scrollY.get() - top, 0), distance)
  );

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    // Drop any sideways offset left over from the swipe layout.
    if (pinned && frame.current) frame.current.scrollLeft = 0;
    const measure = () =>
      setSize({
        distance: Math.max(0, el.scrollWidth - document.documentElement.clientWidth),
        top: section.current?.offsetTop ?? 0,
      });
    // Watch the page too: a section above can grow and move this one down.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // Opening /#series directly: jump again once the sections have their height.
  const jumped = useRef(false);
  useEffect(() => {
    if (jumped.current || !id || window.location.hash !== `#${id}`) return;
    const timer = setTimeout(() => {
      jumped.current = true;
      section.current?.scrollIntoView();
    }, 150);
    return () => clearTimeout(timer);
  }, [id, top, distance]);

  return (
    <section
      id={id}
      ref={section}
      data-pinned={pinned || undefined}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        ref={frame}
        className={cn(
          "flex h-svh items-center",
          pinned ? "sticky top-0 overflow-hidden" : "no-scrollbar snap-x scroll-px-6 overflow-x-auto sm:scroll-px-16"
        )}
      >
        <motion.div
          ref={row}
          className={cn("w-max shrink-0 px-6 sm:px-16", pinned && "will-change-transform", className)}
          style={{ x: pinned ? x : 0 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
