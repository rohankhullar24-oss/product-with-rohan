// Runs the marbles on the home page. Each wire run has its own canvas that
// scrolls with the page, and only the runs on screen are drawn. The rails are
// read from the drawn SVG paths, so what you see is what the marbles follow.

const CELL = 96; // one marble in the sprite sheet
const SUN: [number, number] = [0.84, 1.6]; // where the shadow falls, in marble radii
const KINDS = 6;

type Path = { x: Float32Array; y: Float32Array; nx: Float32Array; ny: Float32Array; len: number; step: number };
type Ball = {
  x: number; y: number; vx: number; vy: number; rot: number; kind: number; alpha: number;
  on: "a" | "ext" | "b" | "air" | "pile" | "lane" | "out";
  s: number; v: number; ok: boolean; want: number; lane: number; age: number;
};

function trace(el: SVGPathElement, lift: number, up: number): Path {
  const len = el.getTotalLength();
  const count = Math.max(2, Math.ceil(len / 4));
  const step = len / (count - 1);
  const p: Path = { x: new Float32Array(count), y: new Float32Array(count), nx: new Float32Array(count), ny: new Float32Array(count), len, step };
  for (let i = 0; i < count; i++) {
    const q = el.getPointAtLength(i * step);
    p.x[i] = q.x;
    p.y[i] = q.y;
  }
  for (let i = 0; i < count; i++) {
    const a = Math.max(0, i - 1), b = Math.min(count - 1, i + 1);
    const dx = p.x[b] - p.x[a], dy = p.y[b] - p.y[a], d = Math.hypot(dx, dy) || 1;
    p.nx[i] = (dy / d) * up * lift;
    p.ny[i] = (-dx / d) * up * lift;
  }
  return p;
}

function at(p: Path, s: number) {
  const f = Math.min(p.x.length - 1.001, Math.max(0, s / p.step));
  const i = Math.floor(f), u = f - i;
  const mix = (a: Float32Array) => a[i] * (1 - u) + a[i + 1] * u;
  return { x: mix(p.x) + mix(p.nx), y: mix(p.y) + mix(p.ny), sx: (p.x[i + 1] - p.x[i]) / p.step, sy: (p.y[i + 1] - p.y[i]) / p.step };
}

/** Small seeded generator, so every visit sees the same fair sequence. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 100 outcomes with exactly `n` successes, spread out but not like clockwork. */
function outcomes(n: number, rnd: () => number): boolean[] {
  const o = Array.from({ length: 100 }, (_, i) => Math.floor(((i + 1) * n) / 100) > Math.floor((i * n) / 100));
  for (let i = 0; i < 99; i++) if (rnd() < 0.45) [o[i], o[i + 1]] = [o[i + 1], o[i]];
  return o;
}

export class Run {
  private ctx: CanvasRenderingContext2D;
  private w = 0; private h = 0; private r = 0; private floor = 0;
  private a?: Path; private e?: Path; private b?: Path;
  private ext?: SVGPathElement;
  private back: [number, number] = [0, 0];
  private pull = 0; // 1 = pulled back (before), 0 = extended (after)
  balls: Ball[] = [];
  private boxes: [number, number, number, number][] = [];
  private scale = 1;
  private next = 0; private made = 0;
  private plan: boolean[] = [];
  private rnd = random(7);
  private lanes: number[] = []; private laneTop = 0; private stacks: Ball[][] = [];
  private g = 1000;
  private dir = 1;
  private colours: number[];
  private finger: { x: number; y: number; vx: number; vy: number; t: number } | null = null;
  private joint = 0;
  private moving = 0.1; // seconds left to follow the sliding rail
  seen = false;

  constructor(readonly el: HTMLElement, readonly mode: string, private stage: HTMLElement, private sheet: HTMLImageElement) {
    const c = el.querySelector("canvas")!;
    this.ctx = c.getContext("2d")!;
    const d = el.dataset;
    this.w = +d.w!; this.h = +d.h!; this.r = +d.r!; this.floor = +d.floor!;
    this.colours = (stage.dataset.colours ?? "0,1,2,3,4,5").split(",").map(Number);
    this.g = 1000 * (this.r / 13) ** 0.8;
    const q = (k: string) => el.querySelector<SVGPathElement>(`[data-rail="${k}"]`);
    const a = q("a"), e = q("ext"), b = q("b");
    const lift = this.r * 0.72;
    if (a) {
      // "Up" is the side of the rail the marble sits on. It follows the travel direction.
      const mid = a.getPointAtLength(a.getTotalLength() * 0.98), pre = a.getPointAtLength(a.getTotalLength() * 0.9);
      const rollsRight = mode === "queue" || mode === "sort" ? true : mid.x > pre.x;
      this.dir = rollsRight ? 1 : -1;
      this.a = trace(a, lift, this.dir);
      if (e) this.e = trace(e, lift, this.dir);
      if (b) this.b = trace(b, lift, this.dir);
    }
    if (e && this.a && this.e) {
      const cs = getComputedStyle(e);
      this.back = [parseFloat(cs.getPropertyValue("--bx")), parseFloat(cs.getPropertyValue("--by"))];
      this.ext = e;
      let best = 1e9;
      for (let i = 0; i < this.a.x.length; i++) {
        const q = Math.hypot(this.a.x[i] - this.e.x[0], this.a.y[i] - this.e.y[0]);
        if (q < best) { best = q; this.joint = i * this.a.step; }
      }
    }
    if (d.lanes) {
      this.lanes = d.lanes.split(",").map(Number);
      this.laneTop = +d.laneTop!;
      this.stacks = this.lanes.map(() => []);
    }
    this.size();
  }

  size() {
    const c = this.ctx.canvas, css = this.el.clientWidth;
    if (!css) return;
    const dpr = Math.min(window.devicePixelRatio || 1, css > 800 ? 1.5 : 2);
    this.scale = (css / this.w) * dpr;
    const W = Math.round(this.w * this.scale), H = Math.round(this.h * this.scale);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; this.boxes = []; }
  }

  visible() { return this.el.clientWidth > 0; }

  /** How many in 100 make it, as the switch is set now. */
  private share() {
    return Number(this.before() ? this.stage.dataset.from : this.stage.dataset.to);
  }
  private before() {
    const s = this.stage.closest(".hp-scene")?.querySelector<HTMLInputElement>('input[value="before"]');
    return !!s?.checked;
  }

  /** The switch was used: start a fresh 100 and follow the rail as it slides. */
  reset() {
    this.moving = 1.4;
    this.plan = [];
    this.made = 0;
  }

  /** Plays the run forward without drawing, so it opens mid-flow instead of empty. */
  warm(seconds: number) {
    for (let t = 0; t < seconds; t += 1 / 60) this.tick(1 / 60);
  }

  private spawn(): Ball {
    return {
      x: 0, y: -99, vx: 0, vy: 0, rot: this.rnd() * 6.28, kind: this.colours[Math.floor(this.rnd() * this.colours.length)], alpha: 1,
      on: "a", s: 0, v: 120, ok: true, want: 0, lane: 0, age: 0,
    };
  }

  tick(dt: number) {
    if (this.ext && this.moving > 0) {
      this.pull = this.slide();
      this.moving -= dt;
    }
    this.next -= dt;
    if (this.mode === "jump" && this.next <= 0) {
      const k = this.made % 100;
      if (!this.plan.length || k === 0) this.plan = outcomes(this.share(), this.rnd);
      const m = this.spawn();
      m.ok = this.plan[k];
      this.made++;
      m.want = m.ok ? 1 : 0.34 + this.rnd() * 0.42;
      this.balls.push(m);
      this.next = 0.5 + this.rnd() * 0.16;
    }
    if (this.mode === "sort" && this.next <= 0) {
      const m = this.spawn();
      m.lane = (this.made * 4) % 9;
      m.kind = m.lane % KINDS;
      m.v = 190;
      this.made++;
      this.balls.push(m);
      this.next = 0.42;
    }
    if (this.mode === "queue" && this.next <= 0 && this.made < 10) {
      const m = this.spawn();
      m.lane = this.made++;
      m.kind = m.lane % KINDS;
      m.v = 150;
      this.balls.push(m);
      this.next = 0.42;
    }
    if (this.mode === "heap" && this.next <= 0 && this.made < (this.w > 600 ? 34 : 24)) {
      const m = this.spawn();
      m.on = "pile";
      m.x = this.w * (0.12 + 0.76 * this.rnd());
      m.y = -this.r * 2;
      m.kind = this.made % KINDS;
      this.made++;
      this.balls.push(m);
      this.next = 0.07;
    }
    for (const m of this.balls) this.move(m, dt);
    this.settle(dt);
    this.balls = this.balls.filter((m) => m.on !== "out" && m.alpha > 0.02);
  }

  /** Reads how far the sliding rail has moved, mid-animation too. */
  private slide() {
    const t = getComputedStyle(this.ext!).transform;
    if (!t || t === "none" || !this.back[0]) return 0;
    return parseFloat(t.split(",")[4]) / this.back[0];
  }

  private place(m: Ball, p: Path, ox = 0, oy = 0) {
    const q = at(p, m.s);
    const x = q.x + ox, y = q.y + oy;
    m.x = x; m.y = y;
    return q;
  }

  private move(m: Ball, dt: number) {
    const { g, r } = this;
    m.age += dt;
    const turn = (d: number) => { m.rot += (d / r) * this.dir; };
    if (m.on === "a" && this.a) {
      const q = at(this.a, m.s);
      m.v = Math.max(70, m.v + (g * 0.62 * q.sy - m.v * 0.55) * dt);
      if (this.mode === "queue") {
        const ahead = this.balls.find((o) => o.lane === m.lane - 1);
        const stop = ahead ? ahead.s - 2 * r : this.a.len - r * 2.35;
        if (m.s + m.v * dt >= stop) {
          m.s = stop;
          if (ahead && m.v > 90) ahead.v = Math.max(ahead.v, 0);
          m.v = 0;
          this.place(m, this.a);
          return;
        }
      }
      const end = this.e ? this.joint + this.pull * Math.hypot(this.back[0], this.back[1]) * -1 : this.a.len;
      m.s += m.v * dt;
      turn(m.v * dt);
      this.place(m, this.a);
      if (this.mode === "sort" && m.x >= this.lanes[m.lane]) { m.on = "lane"; m.vy = 40; m.x = this.lanes[m.lane]; this.stacks[m.lane].push(m); return; }
      if (this.e && m.s >= end) { m.on = "ext"; m.s -= end; }
      else if (m.s >= this.a.len) m.on = "out";
    } else if (m.on === "ext" && this.e && this.b) {
      const ox = this.back[0] * this.pull, oy = this.back[1] * this.pull;
      const lip = at(this.e, this.e.len);
      const lx = lip.x + ox, ly = lip.y + oy;
      const to = at(this.b, r * 1.5);
      const D = Math.abs(to.x - lx) * m.want, dy = to.y - ly;
      const c = Math.abs(lip.sx), tan = lip.sy / c;
      const need = Math.sqrt((g * D * D) / (2 * c * c * Math.max(20, dy - D * tan)));
      m.v += (need - m.v) * Math.min(1, dt * 9);
      m.s += m.v * dt;
      turn(m.v * dt);
      const q = this.place(m, this.e, ox, oy);
      if (m.s >= this.e.len) {
        m.x = lx; m.y = ly;
        m.vx = need * q.sx; m.vy = need * lip.sy;
        m.on = "air";
      }
    } else if (m.on === "air" && this.b) {
      m.vy += g * dt;
      m.x += m.vx * dt; m.y += m.vy * dt;
      turn(Math.abs(m.vx) * dt);
      const to = at(this.b, r * 1.5);
      if (m.ok && (m.x - to.x) * this.dir >= 0) {
        m.on = "b";
        m.s = r * 1.5 + Math.abs(m.x - to.x);
        m.v = Math.hypot(m.vx, m.vy) * 0.72;
        this.place(m, this.b);
      } else if (!m.ok && m.vy > 0 && m.y > to.y + r) m.on = "pile";
      if (m.x < -60 || m.x > this.w + 60) m.on = "out";
    } else if (m.on === "b" && this.b) {
      const q = at(this.b, m.s);
      m.v = Math.max(80, m.v + (g * 0.5 * q.sy - m.v * 0.4) * dt);
      m.s += m.v * dt;
      turn(m.v * dt);
      this.place(m, this.b);
      if (m.s >= this.b.len) m.on = "out";
    } else if (m.on === "lane") {
      const stack = this.stacks[m.lane], i = stack.indexOf(m);
      const bottom = this.floor - r * 1.05 - i * 2 * r;
      const full = stack.length > Math.floor((this.floor - this.laneTop) / (2 * r)) - 1;
      m.vy += g * dt;
      m.y += m.vy * dt;
      if (i === 0 && full) { stack.shift(); m.lane = -1; }
      else if (m.y > bottom) { m.y = bottom; m.vy = m.vy > 130 ? -m.vy * 0.22 : 0; }
      if (m.lane < 0) m.on = "pile";
    }
  }

  /** Loose marbles: gravity, the ledge, each other, and a finger. */
  private settle(dt: number) {
    const { r, g } = this;
    if (this.mode === "sort") {
      for (const m of this.balls) if (m.on === "pile") { m.vy += g * dt; m.y += m.vy * dt; m.alpha = Math.max(0, m.alpha - dt * 3.2); }
      return;
    }
    const loose = this.balls.filter((m) => m.on === "pile");
    if (!loose.length) return;
    const cap = this.mode === "heap" ? 99 : this.w > 600 ? 26 : 15;
    for (let i = 0; i < loose.length - cap; i++) loose[i].alpha -= dt * 1.4;
    const f = this.finger;
    if (f && performance.now() - f.t > 160) this.finger = null;
    for (let n = 0; n < 2; n++) {
      const h = dt / 2;
      for (const m of loose) {
        m.vy += g * h;
        if (f) {
          const dx = m.x - f.x, dy = m.y - f.y, d = Math.hypot(dx, dy), R = r * 2.6;
          if (d < R && d > 0.01) { const k = (R - d) / R; m.vx += (dx / d) * k * 900 * h * 8 + f.vx * k * 0.25; m.vy += (dy / d) * k * 900 * h * 8 + f.vy * k * 0.25; }
        }
        m.vx = Math.max(-1400, Math.min(1400, m.vx * (1 - 0.35 * h)));
        m.vy = Math.max(-1400, Math.min(1800, m.vy));
        m.x += m.vx * h; m.y += m.vy * h;
        if (m.y > this.floor - r) {
          m.y = this.floor - r;
          m.vy = m.vy > 90 ? -m.vy * 0.34 : 0;
          m.vx *= 1 - 1.6 * h;
          if (Math.abs(m.vx) < 3) m.vx = 0;
        }
        if (m.x < r) { m.x = r; m.vx = Math.abs(m.vx) * 0.4; }
        if (m.x > this.w - r) { m.x = this.w - r; m.vx = -Math.abs(m.vx) * 0.4; }
        m.rot += (m.vx * h) / r;
      }
      for (let i = 0; i < loose.length; i++)
        for (let j = i + 1; j < loose.length; j++) {
          const p = loose[i], q = loose[j];
          const dx = q.x - p.x, dy = q.y - p.y;
          if (Math.abs(dx) > 2 * r || Math.abs(dy) > 2 * r) continue;
          const d = Math.hypot(dx, dy) || 0.01;
          if (d >= 2 * r) continue;
          const ux = dx / d, uy = dy / d, o = (2 * r - d) * 0.5;
          p.x -= ux * o; p.y -= uy * o; q.x += ux * o; q.y += uy * o;
          const rel = (q.vx - p.vx) * ux + (q.vy - p.vy) * uy;
          if (rel < 0) { const k = -rel * (rel < -60 ? 0.68 : 0.5); p.vx -= ux * k; p.vy -= uy * k; q.vx += ux * k; q.vy += uy * k; }
        }
      for (const m of loose) if (m.y > this.floor - r) m.y = this.floor - r;
    }
  }

  point(x: number, y: number) {
    const k = this.w / this.el.clientWidth, now = performance.now(), px = x * k, py = y * k;
    const f = this.finger, t = f ? Math.max(8, now - f.t) / 1000 : 0;
    this.finger = { x: px, y: py, t: now, vx: f ? (px - f.x) / t / 12 : 0, vy: f ? (py - f.y) / t / 12 : 0 };
  }

  /** A tap on bare wall drops a marble there. */
  drop(x: number, y: number) {
    if (this.mode === "queue" || this.mode === "sort") return;
    const k = this.w / this.el.clientWidth, m = this.spawn();
    m.on = "pile"; m.x = x * k; m.y = y * k; m.vx = (this.rnd() - 0.5) * 60;
    this.balls.push(m);
  }

  draw() {
    const { ctx, r, scale } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (const b of this.boxes) ctx.clearRect(...b);
    this.boxes = [];
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.save();
    ctx.beginPath(); // nothing shows below the ledge
    ctx.rect(-60, -60, this.w + 120, this.floor + 62);
    ctx.clip();
    const S = r * 3.8, D = r * 2.08;
    for (const m of this.balls) {
      if (m.y < -r * 5 || m.y > this.h + r * 2) continue;
      ctx.globalAlpha = m.alpha;
      ctx.drawImage(this.sheet, m.kind * CELL, CELL, CELL, CELL, m.x + SUN[0] * r - S / 2, m.y + SUN[1] * r - S / 2, S, S);
    }
    for (const m of this.balls) {
      if (m.y < -r * 5 || m.y > this.h + r * 2) continue;
      ctx.globalAlpha = m.alpha;
      const c = Math.cos(m.rot) * scale, s = Math.sin(m.rot) * scale;
      ctx.setTransform(c, s, -s, c, m.x * scale, m.y * scale);
      ctx.drawImage(this.sheet, m.kind * CELL, 0, CELL, CELL, -D / 2, -D / 2, D, D);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.drawImage(this.sheet, KINDS * CELL, 0, CELL, CELL, m.x - D / 2, m.y - D / 2, D, D);
      const x0 = Math.floor((m.x - r * 1.3) * scale) - 1, y0 = Math.floor((m.y - r * 1.3) * scale) - 1;
      this.boxes.push([x0, y0, Math.ceil(r * 4.2 * scale) + 3, Math.ceil(r * 5 * scale) + 3]);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

export function start(root: HTMLElement, sheetUrl: string): () => void {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const off = new AbortController();
  const on = { signal: off.signal, passive: true } as const;
  const sheet = new Image();
  let runs: Run[] = [];
  const active = new Set<Run>();
  let frame = 0, last = 0, alive = true;

  const loop = (now: number) => {
    frame = 0;
    const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    for (const run of active) { run.tick(dt); run.draw(); }
    wake();
  };
  const wake = () => {
    if (!frame && alive && active.size && !document.hidden && !still.matches) frame = requestAnimationFrame(loop);
  };

  sheet.onload = () => {
    if (!alive) return;
    const owner = new Map<Element, Run>();
    const see = new IntersectionObserver(
      (items) => {
        for (const i of items) {
          const run = owner.get(i.target)!;
          if (!i.isIntersecting || !run.visible()) { active.delete(run); continue; }
          if (!run.seen) {
            run.seen = true;
            run.size();
            const mode = run.mode;
            run.warm(still.matches ? 7 : mode === "jump" ? 3.4 : mode === "sort" ? 2.4 : 0);
          }
          run.draw();
          active.add(run);
        }
        last = performance.now();
        wake();
      },
      { rootMargin: "80px 0px" },
    );
    root.querySelectorAll<HTMLElement>("[data-stage]").forEach((stage) => {
      stage.querySelectorAll<HTMLElement>("[data-run]").forEach((el) => {
        const run = new Run(el, stage.dataset.stage!, stage, sheet);
        runs.push(run);
        owner.set(el, run);
        see.observe(el);
      });
      const scene = stage.closest<HTMLElement>(".hp-scene") ?? stage;
      const mine = () => runs.filter((r) => stage.contains(r.el) && r.visible());
      const local = (e: PointerEvent | MouseEvent, r: Run) => { const b = r.el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] as const; };
      scene.addEventListener("pointermove", (e) => { for (const r of mine()) r.point(...local(e, r)); }, on);
      scene.addEventListener("click", (e) => {
        if ((e.target as Element).closest("a,button,label,input,summary,p,h1,h2,h3,li") || still.matches) return;
        for (const r of mine()) r.drop(...local(e, r));
      }, on);
      scene.addEventListener("change", () => {
        for (const r of mine()) {
          r.reset();
          if (still.matches) { r.balls = []; r.warm(7); r.draw(); }
        }
      }, on);
    });
    let wide = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === wide) return; // phone address bars only change the height
      wide = window.innerWidth;
      for (const r of runs) { r.size(); if (active.has(r)) r.draw(); }
    }, on);
    document.addEventListener("visibilitychange", () => { last = performance.now(); wake(); }, on);
    still.addEventListener("change", () => wake(), on);

    // Each run shows its fix once by itself, a few seconds after it comes into
    // view, unless the visitor has already used the switch.
    if (!still.matches) {
      const wait = new Map<Element, number>();
      const fix = new IntersectionObserver((items) => {
        for (const i of items) {
          clearTimeout(wait.get(i.target));
          if (!i.isIntersecting) continue;
          wait.set(i.target, window.setTimeout(() => {
            fix.unobserve(i.target);
            const after = i.target.closest(".hp-scene")!.querySelector<HTMLInputElement>("input[value=after]")!;
            if (after.checked) return;
            after.checked = true;
            after.dispatchEvent(new Event("change", { bubbles: true }));
          }, 5000));
        }
      }, { threshold: 0.6 });
      root.querySelectorAll(".hp-scene:has(input) .hp-count").forEach((el) => {
        fix.observe(el);
        el.closest(".hp-scene")!.addEventListener("pointerdown", (e) => {
          if ((e.target as Element).closest("fieldset")) { clearTimeout(wait.get(el)); fix.unobserve(el); }
        }, on);
      });
      off.signal.addEventListener("abort", () => { fix.disconnect(); wait.forEach((t) => clearTimeout(t)); });
    }
    off.signal.addEventListener("abort", () => see.disconnect());
  };
  sheet.src = sheetUrl;

  return () => { alive = false; cancelAnimationFrame(frame); active.clear(); runs = []; off.abort(); };
}
