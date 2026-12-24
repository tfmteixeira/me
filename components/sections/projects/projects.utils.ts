import type { Project } from "./projects.data";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2017-09" -> months since year 0, so dates compare and interpolate as numbers */
export const toMonth = (date: string) => {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month - 1;
};

export const monthName = (m: number) => MONTHS[((m % 12) + 12) % 12];
export const yearOf = (m: number) => Math.floor(m / 12);

export const formatMonth = (date?: string) => {
  if (!date) return "present";
  const m = toMonth(date);
  return `${monthName(m)} ${yearOf(m)}`;
};

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

/** Part of a step the current job's card rests for; the walk ends there, at today. */
export const LAST_REST = 0.6;
/** Months shown before the first project, per step. */
const LEAD_MONTHS = 22;

/**
 * The walk is measured in steps, one per project: step i starts at project i's first month and ends at
 * project i+1's. Every project gets the same amount of scroll; the months in it set how dense the road is.
 */
export const createTimeline = (projects: Project[], today: number) => {
  const starts = projects.map((p) => toMonth(p.startDate));
  const last = projects.length - 1;
  const lengthOf = (i: number) =>
    i === last
      ? Math.max(1, today - starts[last]) / LAST_REST
      : starts[i + 1] - starts[i];

  return {
    monthAt(step: number) {
      if (step < 0) return starts[0] + step * LEAD_MONTHS;
      const i = Math.min(last, Math.floor(step));
      return starts[i] + (step - i) * lengthOf(i);
    },
    stepAt(month: number) {
      if (month < starts[0]) return (month - starts[0]) / LEAD_MONTHS;
      let i = last;
      while (month < starts[i]) i--;
      return i + (month - starts[i]) / lengthOf(i);
    },
    projectAt(month: number) {
      if (month < starts[0] || month > today) return undefined;
      let i = last;
      while (month < starts[i]) i--;
      return projects[i];
    },
    first: starts[0],
  };
};
