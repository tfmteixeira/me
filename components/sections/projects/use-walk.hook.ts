import { RefObject, useEffect } from "react";
import { clamp } from "../../shared/utils/clamp";
import type { Project } from "./projects.data";
import { LAST_REST, createTimeline, monthName, yearOf } from "./projects.utils";
import { createScene, drawRoad } from "./road";

/** the walk starts this far before the first project (in steps) */
const LEAD = 0.45;

interface WalkRefs {
  section: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLDivElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  date: RefObject<HTMLDivElement | null>;
}

/**
 * Scroll walks a camera along the road (see road.ts). Off under prefers-reduced-motion, where the section
 * stays a plain list: [data-live] on the section is what turns the styles of the walk on.
 */
export const useWalk = (
  { section, stage, canvas, date }: WalkRefs,
  projects: Project[]
) => {
  useEffect(() => {
    const root = section.current;
    const box = stage.current;
    const label = date.current;
    const ctx = canvas.current?.getContext("2d");
    if (!root || !box || !label || !ctx) return;

    const cards = Array.from(box.querySelectorAll<HTMLElement>("[data-card]"));
    const [monthEl, yearEl] = Array.from(label.children);
    const now = new Date();
    const today = now.getFullYear() * 12 + now.getMonth();
    const timeline = createTimeline(projects, today);
    const lastStep = projects.length - 1 + LAST_REST;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const font = getComputedStyle(box).fontFamily;

    let width = 0;
    let height = 0;
    let frame = 0;
    let step = NaN;
    let last = 0;

    const target = () => {
      const r = root.getBoundingClientRect();
      return -LEAD + clamp(-r.top / (r.height - height)) * (lastStep + LEAD);
    };

    const draw = () => {
      const scene = createScene(step, width, height);

      cards.forEach((card, i) => {
        const { x, y, k, turn, opacity } = scene.placeCard(i, i === cards.length - 1);
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${k.toFixed(4)}) perspective(900px) rotateY(${turn.toFixed(2)}deg)`;
        // opacity only: visibility would drop passed projects from the accessibility tree
        card.style.opacity = opacity.toFixed(3);
      });

      // the current job is on screen: nothing left to jump to
      root.toggleAttribute("data-arrived", step > projects.length - 1.3);

      const month = Math.min(today, Math.floor(timeline.monthAt(step) + 0.05));
      const { x, y } = scene.here;
      monthEl.textContent = monthName(month);
      yearEl.textContent = String(yearOf(month));
      label.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 26).toFixed(1)}px, 0) translate(-50%, -100%)`;

      drawRoad(ctx, scene, timeline, {
        width: label.offsetWidth,
        height: label.offsetHeight,
        font,
      });
    };

    const tick = (time: number) => {
      const goal = target();
      if (Number.isNaN(step)) step = goal;
      // ease towards the scroll position, at the same pace on 60 and 120 Hz screens
      const dt = last ? Math.min(100, time - last) : 16;
      step += (goal - step) * (1 - Math.exp(-dt / 70));
      if (Math.abs(goal - step) < 0.0006) step = goal;
      draw();
      last = step === goal ? 0 : time;
      frame = step === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      width = box.clientWidth;
      height = box.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ctx.canvas.width = width * dpr;
      ctx.canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wake();
    };

    const setMode = () => {
      root.toggleAttribute("data-live", !reduced.matches);
      if (!reduced.matches) {
        step = NaN;
        resize();
        return;
      }
      cancelAnimationFrame(frame);
      frame = 0;
      cards.forEach((card) => {
        card.style.removeProperty("transform");
        card.style.removeProperty("opacity");
      });
    };

    setMode();
    const observer = new ResizeObserver(resize);
    observer.observe(box);
    window.addEventListener("scroll", wake, { passive: true });
    reduced.addEventListener("change", setMode);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      reduced.removeEventListener("change", setMode);
      root.removeAttribute("data-live");
      root.removeAttribute("data-arrived");
    };
  }, [section, stage, canvas, date, projects]);
};
