'use client';
import { useEffect, useRef } from 'react';

const GAP = 22; // same grid as the hero's old dot layer
const REACH = 240; // px around the cursor that the wave touches
const AMP = 7; // max dot displacement, px
const FADE = 1400; // ms for the wave to settle after the mouse stops
const DOT_ALPHA = 0.16; // grid dots: muted text colour, faint
const HOP = 260; // ms for a spark to travel from one dot to the next

type Spark = {
  i: number;
  j: number;
  pi: number;
  pj: number;
  p: number;
  dir: number;
  hops: number;
  c: string;
};
const DIRS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
] as const;

/**
 * Page background: a dot grid on a canvas, with sparks of light hopping from dot to dot and a
 * wave that ripples out from the cursor; a soft light under the cursor and a glow inside the
 * hovered card (--gx/--gy). Reduced motion gets the still grid only.
 */
export function Spotlight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const root = document.documentElement;
    let w = 0;
    let h = 0;
    let base = '';
    let hot = '';
    let palette: string[] = [];
    let grid: HTMLCanvasElement | undefined; // the still grid, drawn once per size/theme
    let sparks: Spark[] = [];
    const flashes: { x: number; y: number; t: number; c: string }[] = [];
    let prev = 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = -1e4;
    let my = -1e4;
    let last = 0;
    let frame = 0;

    const colours = () => {
      const s = getComputedStyle(root);
      base = s.getPropertyValue('--pf-muted').trim() || '#64748b';
      hot = s.getPropertyValue('--pf-primary').trim() || '#3b82f6';
      palette = ['--pf-primary', '--pf-violet', '--pf-success', '--pf-warning']
        .map((v) => s.getPropertyValue(v).trim())
        .filter(Boolean)
        .concat('#db2777', '#06b6d4');
      grid = undefined;
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid = undefined;
      // About one spark per 300×300 px: a few on phones, more on big screens.
      sparks = Array.from(
        { length: Math.min(14, Math.max(4, Math.round((w * h) / 90000))) },
        spawn,
      );
    };
    const cols = () => Math.ceil(w / GAP);
    const rows = () => Math.ceil(h / GAP);
    const at = (i: number) => GAP / 2 + i * GAP;
    const rnd = (n: number) => Math.floor(Math.random() * n);
    function spawn(): Spark {
      const i = rnd(cols());
      const j = rnd(rows());
      return {
        i,
        j,
        pi: i,
        pj: j,
        p: 1,
        dir: rnd(4),
        hops: 6 + rnd(14),
        c: palette[rnd(palette.length)] ?? hot,
      };
    }
    const stillGrid = () => {
      if (grid) return grid;
      grid = document.createElement('canvas');
      grid.width = canvas.width;
      grid.height = canvas.height;
      const g = grid.getContext('2d');
      if (!g) return grid;
      g.setTransform(ctx.getTransform());
      g.fillStyle = base;
      g.globalAlpha = DOT_ALPHA;
      g.beginPath();
      for (let y = GAP / 2; y < h; y += GAP)
        for (let x = GAP / 2; x < w; x += GAP) g.rect(x - 1, y - 1, 2, 2);
      g.fill();
      return grid;
    };
    // Sparks walk the grid, mostly straight with the odd turn; each dot they reach flashes.
    const sparkle = (t: number, dt: number) => {
      sparks = sparks.map((k) => {
        k.p += dt / HOP;
        if (k.p < 1) return k;
        if (k.pi !== k.i || k.pj !== k.j) flashes.push({ x: at(k.i), y: at(k.j), t, c: k.c });
        if (--k.hops <= 0) return spawn();
        if (Math.random() < 0.35) k.dir = (k.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
        const [di, dj] = DIRS[k.dir] ?? [1, 0];
        const ni = k.i + di;
        const nj = k.j + dj;
        if (ni < 0 || nj < 0 || ni >= cols() || nj >= rows()) return spawn();
        Object.assign(k, { pi: k.i, pj: k.j, i: ni, j: nj, p: 0 });
        return k;
      });
      while (flashes.length && t - (flashes[0]?.t ?? t) > 700) flashes.shift();
      for (const f of flashes) {
        ctx.globalAlpha = 0.4 * (1 - (t - f.t) / 700);
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const k of sparks) {
        if (k.p >= 1) continue;
        const e = 1 - (1 - k.p) ** 2;
        const x0 = at(k.pi);
        const y0 = at(k.pj);
        const x = x0 + (at(k.i) - x0) * e;
        const y = y0 + (at(k.j) - y0) * e;
        const life = Math.min(1, k.hops / 3);
        ctx.strokeStyle = k.c;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.22 * life;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = k.c;
        ctx.globalAlpha = 0.08 * life;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.55 * life;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const draw = (t: number) => {
      const dt = Math.min(64, t - (prev || t));
      prev = t;
      const energy = Math.max(0, 1 - (t - last) / FADE);
      ctx.clearRect(0, 0, w, h);
      if (energy === 0) {
        const img = stillGrid(); // built before the reset below: it copies the dpr transform
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(img, 0, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = base;
        ctx.globalAlpha = DOT_ALPHA;
        ctx.beginPath();
        const near: [number, number, number][] = [];
        for (let y = GAP / 2; y < h; y += GAP) {
          for (let x = GAP / 2; x < w; x += GAP) {
            const dx = x - mx;
            const dy = y - my;
            const d = Math.hypot(dx, dy);
            if (d < REACH && d > 0) {
              const f = (1 - d / REACH) ** 2 * energy;
              // A ring travelling outward from the cursor, plus a slight push away from it.
              const off = AMP * f * (Math.sin(d * 0.07 - t * 0.008) + 0.6);
              near.push([x + (dx / d) * off, y + (dy / d) * off, f]);
            } else ctx.rect(x - 1, y - 1, 2, 2);
          }
        }
        ctx.fill();
        ctx.fillStyle = hot;
        for (const [x, y, f] of near) {
          ctx.globalAlpha = 0.2 + f * 0.4;
          const r = 0.9 + f * 1.4;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        ctx.globalAlpha = 1;
      }
      if (!calm) sparkle(t, dt);
      // Sparks keep the loop running (rAF pauses in background tabs); otherwise stop when still.
      frame = !calm || energy > 0 ? requestAnimationFrame(draw) : 0;
    };
    const still = () => draw(last + FADE);

    colours();
    size();
    if (calm) still();
    else frame = requestAnimationFrame(draw);
    const onResize = () => {
      size();
      if (!frame) still();
    };
    addEventListener('resize', onResize);
    // Theme toggle (data-theme) or OS scheme change: re-read the token colours.
    const recolour = () => {
      colours();
      if (!frame) still();
    };
    const themeObs = new MutationObserver(recolour);
    themeObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', recolour);

    const live = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
    let move: ((e: PointerEvent) => void) | undefined;
    if (live) {
      root.classList.add('has-spotlight');
      move = (e) => {
        mx = e.clientX;
        my = e.clientY;
        last = performance.now();
        root.style.setProperty('--mx', `${mx}px`);
        root.style.setProperty('--my', `${my}px`);
        const card = (e.target as Element).closest?.<HTMLElement>('.skill-card, .demo-card');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--gx', `${mx - r.left}px`);
          card.style.setProperty('--gy', `${my - r.top}px`);
        }
        if (!frame) frame = requestAnimationFrame(draw);
      };
      addEventListener('pointermove', move, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', onResize);
      if (move) removeEventListener('pointermove', move);
      themeObs.disconnect();
      scheme.removeEventListener('change', recolour);
      root.classList.remove('has-spotlight');
    };
  }, []);
  return (
    <>
      <canvas ref={ref} className="dot-field" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
    </>
  );
}
