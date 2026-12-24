import { RefObject, useEffect } from "react";
import type { Project } from "./projects.data";
import { LAST_REST, clamp, createTimeline, monthName, yearOf } from "./projects.utils";

/** px between two projects along the road */
const STEP_DEPTH = 1400;
/** px from the eye to the plane where a card is life-size */
const FOCAL = 900;
/** the walk starts this far before the first project (in steps) */
const LEAD = 0.45;
/** a card rests beside the reader for this part of its step, then falls behind */
const REST = 0.7;
const HERE = "#e5383b";

interface WalkRefs {
  section: RefObject<HTMLElement>;
  stage: RefObject<HTMLDivElement>;
  canvas: RefObject<HTMLCanvasElement>;
  date: RefObject<HTMLDivElement>;
}

/**
 * Scroll walks a camera along a road where every dot is one month. Cards and road share one projection:
 * screen = vanishing point + offset * FOCAL / (FOCAL + depth). Off under prefers-reduced-motion, where the
 * section stays a plain list.
 */
export const useWalk = (
  { section, stage, canvas, date }: WalkRefs,
  projects: Project[],
  liveAttr: string
) => {
  useEffect(() => {
    const root = section.current;
    const box = stage.current;
    const cv = canvas.current;
    const label = date.current;
    const ctx = cv?.getContext("2d");
    if (!root || !box || !cv || !label || !ctx) return;

    const cards = Array.from(box.querySelectorAll<HTMLElement>("[data-card]"));
    const [monthEl, yearEl] = Array.from(label.children) as HTMLElement[];
    const now = new Date();
    const today = now.getFullYear() * 12 + now.getMonth();
    const timeline = createTimeline(projects, today);
    const lastStep = projects.length - 1 + LAST_REST;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let W = 0;
    let H = 0;
    let frame = 0;
    let step = NaN;
    let last = 0;

    const target = () => {
      const r = root.getBoundingClientRect();
      return -LEAD + clamp(-r.top / (r.height - H)) * (lastStep + LEAD);
    };

    const layout = () => {
      const narrow = W < 900;
      return {
        narrow,
        cx: W / 2,
        horizon: H * (narrow ? 0.22 : 0.4),
        ground: H * (narrow ? 0.7 : 0.46),
        sway: W * (narrow ? 0.24 : 0.25),
        cardX: narrow ? 0 : W * 0.235,
        cardY: H * (narrow ? 0.46 : 0.6),
      };
    };

    const draw = () => {
      const { narrow, cx, horizon, ground, sway, cardX, cardY } = layout();
      const roadX = (s: number) => sway * Math.cos(Math.PI * (s - REST / 2));
      const project = (s: number) => {
        const k = FOCAL / (FOCAL + (s - step) * STEP_DEPTH);
        return { k, x: cx + roadX(s) * k, y: horizon + ground * k };
      };

      cards.forEach((card, i) => {
        const u = step - i;
        const side = i % 2 === 0 ? -1 : 1;
        const isLast = i === cards.length - 1;
        const depth =
          u < 0 ? -u * STEP_DEPTH : u < REST || isLast ? 0 : -(u - REST) * STEP_DEPTH;
        const k = FOCAL / Math.max(120, FOCAL + depth);
        const opacity =
          depth >= 0 ? clamp(1.2 - depth / (2.6 * STEP_DEPTH)) : clamp((520 + depth) / 220);
        // a card left behind also slides outwards, or its inner edge would stay on screen as it grows
        const x = cx + side * (cardX * k + Math.max(0, -depth) * (narrow ? 1.1 : 1.4));
        const y = horizon + (cardY - horizon) * k;
        const turn = clamp(depth / STEP_DEPTH) * side * -16;
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${k.toFixed(4)}) perspective(900px) rotateY(${turn.toFixed(2)}deg)`;
        // opacity only: visibility would drop passed projects from the accessibility tree
        card.style.opacity = opacity.toFixed(3);
      });

      ctx.clearRect(0, 0, W, H);
      const here = timeline.monthAt(step);
      const from = Math.floor(timeline.monthAt(step - 0.5));
      const to = Math.ceil(timeline.monthAt(step + 3.4));
      ctx.textAlign = "center";
      // the road ahead runs behind the date: leave its dots out there so the digits stay clean
      const spot = project(step);
      const halfDate = label.offsetWidth / 2 + 14;
      const dateTop = spot.y - 26 - label.offsetHeight;
      const underDate = (x: number, y: number, pad = 0) =>
        Math.abs(x - spot.x) < halfDate + pad && y > dateTop - pad && y < spot.y - 20 + pad;
      for (let m = to; m >= from; m--) {
        const s = timeline.stepAt(m);
        if (FOCAL + (s - step) * STEP_DEPTH < 140) continue;
        const { k, x, y } = project(s);
        if (y > H + 40 || underDate(x, y) || Math.hypot(x - spot.x, (y - spot.y) * 2) < 24) continue;
        const owner = timeline.projectAt(m);
        const fog = clamp(1.25 - (s - step) / 3);
        ctx.globalAlpha = fog * (owner ? 1 : 0.28);
        ctx.fillStyle = owner?.color ?? "#000";
        const january = m % 12 === 0;
        const r = (january ? 9 : 6) * k;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const labelX = x + (roadX(s) > 0 ? 70 : -70) * k;
        if (january && k > 0.2 && !underDate(labelX, y, 40 * k)) {
          ctx.globalAlpha = fog * 0.45;
          ctx.fillStyle = "#000";
          ctx.font = `300 ${(34 * k).toFixed(1)}px ${getComputedStyle(box).fontFamily}`;
          ctx.fillText(String(yearOf(m)), labelX, y + 6 * k);
        }
      }

      ctx.globalAlpha = 0.16;
      ctx.fillStyle = HERE;
      ctx.beginPath();
      ctx.ellipse(spot.x, spot.y, 30, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.ellipse(spot.x, spot.y, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      const m = Math.min(today, Math.floor(here + 0.05));
      const name = monthName(m);
      const year = String(yearOf(m));
      if (monthEl.textContent !== name) monthEl.textContent = name;
      if (yearEl.textContent !== year) yearEl.textContent = year;
      label.style.transform = `translate3d(${spot.x.toFixed(1)}px, ${(spot.y - 26).toFixed(1)}px, 0) translate(-50%, -100%)`;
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
      W = box.clientWidth;
      H = box.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wake();
    };

    const setMode = () => {
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        root.removeAttribute(liveAttr);
        cards.forEach((c) =>
          ["transform", "opacity"].forEach((k) => c.style.removeProperty(k))
        );
      } else {
        root.setAttribute(liveAttr, "");
        step = NaN;
        resize();
      }
    };

    setMode();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    window.addEventListener("scroll", wake, { passive: true });
    reduced.addEventListener("change", setMode);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      reduced.removeEventListener("change", setMode);
      root.removeAttribute(liveAttr);
    };
  }, [section, stage, canvas, date, projects, liveAttr]);
};
