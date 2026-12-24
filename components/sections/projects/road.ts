import { clamp } from "../../shared/utils/clamp";
import type { Timeline } from "./projects.utils";
import { yearOf } from "./projects.utils";

/** px between two projects along the road */
const STEP_DEPTH = 1400;
/** px from the eye to the plane where a card is life-size */
const FOCAL = 900;
/** a card rests beside the reader for this part of its step, then falls behind */
const REST = 0.7;
const HERE = "#e5383b";

export type Scene = ReturnType<typeof createScene>;

/**
 * What the camera sees at a point of the walk. Cards and road share one projection:
 * screen = vanishing point + offset * FOCAL / (FOCAL + depth).
 */
export const createScene = (step: number, width: number, height: number) => {
  const narrow = width < 900;
  const cx = width / 2;
  const horizon = height * (narrow ? 0.22 : 0.4);
  const ground = height * (narrow ? 0.7 : 0.46);
  const sway = width * (narrow ? 0.24 : 0.25);
  const cardX = narrow ? 0 : width * 0.235;
  const cardY = height * (narrow ? 0.46 : 0.6);

  const depthOf = (s: number) => (s - step) * STEP_DEPTH;
  const roadX = (s: number) => sway * Math.cos(Math.PI * (s - REST / 2));
  const project = (s: number) => {
    const k = FOCAL / (FOCAL + depthOf(s));
    return { k, x: cx + roadX(s) * k, y: horizon + ground * k };
  };

  const placeCard = (i: number, isLast: boolean) => {
    const passed = step - i;
    const side = i % 2 === 0 ? -1 : 1;
    let depth = 0;
    if (passed < 0) depth = -passed * STEP_DEPTH;
    else if (passed > REST && !isLast) depth = (REST - passed) * STEP_DEPTH;

    const k = FOCAL / Math.max(120, FOCAL + depth);
    // a card left behind also slides outwards, or its inner edge would stay on screen as it grows
    const outwards = Math.max(0, -depth) * (narrow ? 1.1 : 1.4);
    return {
      x: cx + side * (cardX * k + outwards),
      y: horizon + (cardY - horizon) * k,
      k,
      turn: clamp(depth / STEP_DEPTH) * side * -16,
      opacity:
        depth >= 0
          ? clamp(1.2 - depth / (2.6 * STEP_DEPTH))
          : clamp((520 + depth) / 220),
    };
  };

  return { step, width, height, here: project(step), depthOf, roadX, project, placeCard };
};

const dot = (ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
};

/** One dot per month, a year beside each January, and the red mark where the reader stands. */
export const drawRoad = (
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  timeline: Timeline,
  date: { width: number; height: number; font: string }
) => {
  const { step, height, here } = scene;
  ctx.clearRect(0, 0, scene.width, height);
  ctx.textAlign = "center";

  // the road ahead runs behind the date: leave its dots out there so the digits stay clean
  const underDate = (x: number, y: number, pad = 0) =>
    Math.abs(x - here.x) < date.width / 2 + 14 + pad &&
    y > here.y - 26 - date.height - pad &&
    y < here.y - 20 + pad;

  const from = Math.floor(timeline.monthAt(step - 0.5));
  const to = Math.ceil(timeline.monthAt(step + 3.4));
  for (let month = to; month >= from; month--) {
    const s = timeline.stepAt(month);
    if (FOCAL + scene.depthOf(s) < 140) continue;
    const { k, x, y } = scene.project(s);
    const onMark = Math.hypot(x - here.x, (y - here.y) * 2) < 24;
    if (y > height + 40 || onMark || underDate(x, y)) continue;

    const owner = timeline.projectAt(month);
    const january = month % 12 === 0;
    const fog = clamp(1.25 - (s - step) / 3);
    const r = (january ? 9 : 6) * k;
    ctx.globalAlpha = fog * (owner ? 1 : 0.28);
    ctx.fillStyle = owner?.color ?? "#000";
    dot(ctx, x, y, r, r * 0.5);

    const labelX = x + (scene.roadX(s) > 0 ? 70 : -70) * k;
    if (january && k > 0.2 && !underDate(labelX, y, 40 * k)) {
      ctx.globalAlpha = fog * 0.45;
      ctx.fillStyle = "#000";
      ctx.font = `300 ${(34 * k).toFixed(1)}px ${date.font}`;
      ctx.fillText(String(yearOf(month)), labelX, y + 6 * k);
    }
  }

  ctx.fillStyle = HERE;
  ctx.globalAlpha = 0.16;
  dot(ctx, here.x, here.y, 30, 15);
  ctx.globalAlpha = 1;
  dot(ctx, here.x, here.y, 11, 6);
};
