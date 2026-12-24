import { RefObject, useEffect } from "react";
import { clamp } from "../../shared/utils/clamp";

const FRAMES = 89;
const frameUrl = (i: number) => `/assets/book/${String(i).padStart(2, "0")}.webp`;

/**
 * Scroll opens the book: progress through the section picks the frame on the canvas and sets --progress,
 * which unrolls the text. Frames load when the section is one screen away. Reduced motion shows the end.
 */
export const useBook = (
  section: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>
) => {
  useEffect(() => {
    const root = section.current;
    const ctx = canvas.current?.getContext("2d");
    if (!root || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frames: HTMLImageElement[] = [];
    let current = 0;
    let pending = 0;

    const draw = () => {
      const frame = frames[current];
      if (frame?.complete && frame.naturalWidth) {
        ctx.drawImage(frame, 0, 0, ctx.canvas.width, ctx.canvas.height);
      }
    };

    const update = () => {
      pending = 0;
      const { top, height } = root.getBoundingClientRect();
      const progress = reduced.matches
        ? 1
        : clamp(-top / (height - window.innerHeight));
      root.style.setProperty("--progress", progress.toFixed(4));
      current = Math.round(progress * (FRAMES - 1));
      draw();
    };
    const wake = () => {
      pending ||= requestAnimationFrame(update);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        for (let i = 0; i < FRAMES; i++) {
          const frame = new Image();
          frame.onload = () => i === current && draw();
          frame.src = frameUrl(i);
          frames.push(frame);
        }
      },
      { rootMargin: "100% 0px" }
    );

    near.observe(root);
    update();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    reduced.addEventListener("change", wake);
    return () => {
      near.disconnect();
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      reduced.removeEventListener("change", wake);
    };
  }, [section, canvas]);
};
