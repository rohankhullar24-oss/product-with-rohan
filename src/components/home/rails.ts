// The wire runs on the home page, one drawing for phones (s) and one for wide
// screens (l). The gaps are data: a gap is `unit` wide for every person in 100
// who was lost, so 50 in 100 finishing draws a gap twice as wide as 75 in 100.

export type View = {
  w: number;
  h: number;
  /** Marble radius. */
  r: number;
  /** Where fallen marbles come to rest. */
  floor: number;
  rails: { a?: string; ext?: string; b?: string; plain?: string[] };
  /** How far the sliding piece pulls back in the "before" state. */
  back?: [number, number];
  /** Fixings on the wall. */
  pins: [number, number][];
  /** The sorter's lane centres, and where its lanes start. */
  lanes?: { x: number[]; top: number };
};

type Jump = {
  w: number; h: number; r: number; floor: number; unit: number;
  from: number; to: number;
  /** 1 rolls right, -1 rolls left. */
  dir: 1 | -1;
  /** Where the far rail starts. */
  landing: [number, number];
  /** Height of the lip when the gap is at its narrowest. */
  lipY: number;
  slope: number; lip: number; slide: number;
  /** Everything before the straight, ending where the straight begins. */
  intro: (x: number, y: number) => string;
  straightFrom: number;
  after: string;
  pins: [number, number][];
};

const n = (v: number) => Math.round(v * 10) / 10;

export function jump(j: Jump): View {
  const d = j.dir;
  const [bx, by] = j.landing;
  const lipX = bx - d * (100 - j.to) * j.unit;
  const shift = (j.to - j.from) * j.unit;
  const baseX = lipX - d * j.lip;
  const baseY = j.lipY + j.lip * 0.24;
  const yAt = (x: number) => baseY + (x - baseX) * d * j.slope;
  const x0 = j.straightFrom;
  const aEnd = lipX - d * (shift + j.lip * 0.4);
  const extStart = baseX - d * j.slide;
  const k = j.lip;
  const ext =
    `M${n(extStart)} ${n(yAt(extStart))} L${n(baseX)} ${n(baseY)} ` +
    `C${n(baseX + d * k * 0.42)} ${n(baseY + k * 0.42 * j.slope)} ${n(baseX + d * k * 0.74)} ${n(baseY + k * 0.1)} ${n(lipX)} ${n(j.lipY)}`;
  return {
    w: j.w, h: j.h, r: j.r, floor: j.floor,
    rails: {
      a: `${j.intro(x0, yAt(x0))} L${n(aEnd)} ${n(yAt(aEnd))}`,
      ext,
      b: `M${bx} ${by} ${j.after}`,
    },
    back: [n(-d * shift), n(-shift * j.slope)],
    pins: j.pins,
  };
}

export const HERO = {
  s: jump({
    w: 390, h: 720, r: 13, floor: 686, unit: 3, from: 50, to: 73, dir: -1,
    landing: [92, 576], lipY: 554, slope: 0.22, lip: 42, slide: 50, straightFrom: 334,
    intro: (x, y) => `M364 -24 V${y - 62} C364 ${y - 20} 354 ${y - 4} ${x} ${y}`,
    after: "C62 588 30 596 -30 622",
    pins: [[364, 120], [364, 330], [318, 537], [60, 589]],
  }),
  l: jump({
    w: 1200, h: 700, r: 17, floor: 664, unit: 4.6, from: 50, to: 73, dir: -1,
    landing: [560, 470], lipY: 424, slope: 0.2, lip: 56, slide: 80, straightFrom: 975,
    intro: (x, y) =>
      `M1140 -24 V${y - 190} C1140 ${y - 90} 1116 ${y - 34} 1044 ${y - 15} L${x} ${y} A62 62 0 0 1 ${x - 9} ${y - 124} A62 62 0 0 1 ${x - 3} ${y + 0.6}`,
    after: "C505 484 420 500 330 528 S120 586 -40 632",
    pins: [[1140, 90], [1062, 361], [913, 263], [830, 410], [470, 491], [240, 552], [60, 602]],
  }),
};

export const REKYC = {
  s: jump({
    w: 390, h: 372, r: 13, floor: 342, unit: 2.9, from: 5, to: 50, dir: 1,
    landing: [332, 134], lipY: 110, slope: 0.2, lip: 42, slide: 112, straightFrom: -40,
    intro: (x, y) => `M${x} ${y}`,
    after: "C352 140 378 146 430 162",
    pins: [[22, 96], [364, 143]],
  }),
  l: jump({
    w: 720, h: 520, r: 17, floor: 488, unit: 5, from: 5, to: 50, dir: 1,
    landing: [630, 196], lipY: 170, slope: 0.18, lip: 56, slide: 204, straightFrom: -60,
    intro: (x, y) => `M${x} ${y}`,
    after: "C668 204 690 228 690 288 V500",
    pins: [[40, 130], [690, 320], [690, 440]],
  }),
};

export const LEADS = {
  s: jump({
    w: 390, h: 372, r: 13, floor: 342, unit: 2.9, from: 17, to: 40, dir: -1,
    landing: [62, 134], lipY: 110, slope: 0.2, lip: 42, slide: 52, straightFrom: 430,
    intro: (x, y) => `M${x} ${y}`,
    after: "C42 140 14 146 -36 162",
    pins: [[368, 91], [30, 143]],
  }),
  l: jump({
    w: 720, h: 520, r: 17, floor: 488, unit: 5, from: 17, to: 40, dir: -1,
    landing: [90, 196], lipY: 170, slope: 0.18, lip: 56, slide: 94, straightFrom: 780,
    intro: (x, y) => `M${x} ${y}`,
    after: "C52 204 30 228 30 288 V500",
    pins: [[680, 127], [560, 149], [30, 320], [30, 440]],
  }),
};

const sorter = (w: number, h: number, r: number, x0: number, step: number, y0: number, top: number): View => {
  const x = Array.from({ length: 9 }, (_, i) => x0 + i * step);
  const end = x[8] + step * 0.5;
  return {
    w, h, r, floor: h - 34, lanes: { x, top },
    rails: {
      a: `M-50 ${y0 - 6} L${end} ${n(y0 + end * 0.07)} V${n(y0 + end * 0.07 - r * 1.6)}`,
      plain: Array.from({ length: 10 }, (_, i) => `M${n(x0 + (i - 0.5) * step)} ${top} V${h - 34}`),
    },
    pins: [[20, y0], [n(end), n(y0 + end * 0.07)]],
  };
};
export const PAYOUTS = { s: sorter(390, 320, 13, 39, 39, 44, 126), l: sorter(720, 460, 17, 80, 70, 56, 168) };

const queue = (w: number, h: number, r: number, end: number): View => ({
  w, h, r, floor: h + 60,
  rails: { a: `M-60 ${n(h * 0.46)} L${end - 14} ${n(h * 0.46 + end * 0.045)} Q${end} ${n(h * 0.47 + end * 0.045)} ${end} ${n(h * 0.46 + end * 0.045 - r * 1.5)}` },
  pins: [[30, n(h * 0.46 + 2)], [n(end * 0.55), n(h * 0.46 + end * 0.026)], [end, n(h * 0.46 + end * 0.045)]],
});
export const QUEUE = { s: queue(390, 120, 15, 362), l: queue(1200, 170, 17, 1110) };

const heap = (w: number, h: number, r: number): View => ({ w, h, r, floor: h, rails: {}, pins: [] });
export const HEAP = { s: heap(390, 400, 17), l: heap(1200, 430, 24) };
