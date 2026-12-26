"use client";

import { useEffect } from "react";

// Makes scrolling go in steps: a row moves sideways to its end and stops.
// Scrolling again moves down to the next row. A hard flick can't skip a row.
export default function ScrollSteps() {
  useEffect(() => {
    let target = 0;
    let raf = 0;
    let gliding = false; // moving down or up between two rows
    let blocked = false; // ignore the rest of the flick that brought us here
    let lastInput = 0;

    const rows = () =>
      [...document.querySelectorAll<HTMLElement>("[data-pinned]")]
        .filter((el) => el.offsetHeight > 0) // skip pages Next.js keeps hidden
        .map((el) => ({
          start: el.offsetTop,
          end: el.offsetTop + el.offsetHeight - window.innerHeight,
        }));

    const animate = () => {
      const y = window.scrollY;
      const left = target - y;
      if (Math.abs(left) < 1.5) {
        window.scrollTo(0, target);
        raf = 0;
        gliding = false;
        return;
      }
      window.scrollTo(0, y + Math.sign(left) * Math.max(1, Math.abs(left) * 0.14));
      raf = requestAnimationFrame(animate);
    };

    const go = (to: number) => {
      target = to;
      if (!raf) raf = requestAnimationFrame(animate);
    };

    // fresh: a new gesture, not the continuation of the last one
    const step = (delta: number, fresh: boolean) => {
      if (fresh) blocked = false;
      if (gliding || blocked || !delta) return;
      const list = rows();
      const y = raf ? target : window.scrollY;
      const down = delta > 0;
      const row = list.find((r) => y >= r.start - 2 && y <= r.end + 2);
      const atEdge = row && (down ? y >= row.end - 2 : y <= row.start + 2);

      if (row && !atEdge) {
        const next = y + Math.sign(delta) * Math.min(Math.abs(delta), 140);
        const clamped = Math.min(row.end, Math.max(row.start, next));
        if (clamped === row.start || clamped === row.end) blocked = true;
        go(clamped);
        return;
      }
      // At the end of a row: only a new gesture moves on to the next one.
      if (!fresh) return;
      const to = down
        ? list.find((r) => r.start > y + 2)?.start
        : list.findLast((r) => r.end < y - 2)?.end;
      if (to === undefined) return;
      gliding = true;
      blocked = true;
      go(to);
    };

    // Uses the time the input happened, so a slow frame isn't read as a pause.
    const isFresh = (now: number) => {
      const fresh = now - lastInput > 200;
      lastInput = now;
      return fresh;
    };

    const onWheel = (e: WheelEvent) => {
      // Leave pinch-zoom and the large photo viewer alone.
      if (e.ctrlKey || document.querySelector("dialog[open]") || !rows().length) return;
      e.preventDefault();
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      step(e.deltaMode === 1 ? raw * 32 : raw, isFresh(e.timeStamp));
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target !== document.body || !rows().length) return;
      const down = ["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key);
      if (!down && !up) return;
      e.preventDefault();
      step(down ? 140 : -140, !e.repeat);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
