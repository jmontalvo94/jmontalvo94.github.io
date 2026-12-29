// The hero picture: a landscape of synthetic day-ahead power prices, drawn in text.
//
// Left to right is the hour of the day, and each step into the distance is one
// more day. Solar output digs a valley around midday, and demand raises ridges in
// the morning and evening. A battery rides across the nearest day, charging when
// power is cheap and discharging when it is expensive.
//
// Each screen column is filled from the nearest day to the farthest, and only the
// part of a farther day that rises above the nearer ones is drawn.

const GLYPHS = ".:-=+*#%";
const SHADES = 6; // --p0 (cheap) to --p5 (expensive)
const DAYS = 26; // how far into the distance we draw
const STEPS = 150;
const DAYS_PER_SECOND = 0.14;
const BATTERY_DAY = 0.55; // how far in the battery rides
const SECONDS_PER_LAP = 26; // the battery crosses one day in this time
const FRAME_MS = 1000 / 24;

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const bump = (h: number, at: number, width: number) => Math.exp(-(((h - at) / width) ** 2));

function hash(n: number) {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

function noise(x: number) {
  const i = Math.floor(x), f = x - i;
  return hash(i) + (hash(i + 1) - hash(i)) * f * f * (3 - 2 * f);
}

// Price from 0 to about 1 for an hour (any real number) on a day (any real number)
function price(hour: number, day: number) {
  const h = ((hour % 24) + 24) % 24;
  const d = day + (hour - h) / 24;
  const sun = 0.45 + 0.55 * noise(d * 0.8);
  const evening = 0.5 + 0.5 * noise(d * 0.9 + 40);
  const wind = 0.16 * noise(d * 1.7 + h * 0.22 + 90);
  const p = 0.24 + 0.3 * bump(h, 8, 2.1) + 0.62 * evening * bump(h, 19.3, 2.3) - 0.3 * sun * bump(h, 13.2, 3) + wind;
  return clamp(p, 0.015, 1.1);
}

export function mountPriceSurface(canvas: HTMLCanvasElement, readout: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  let shades: string[] = [], accent = "", ground = "", font = "";
  let cols = 0, rows = 0, cw = 0, lh = 0, hours = 30;
  let glyph = new Uint8Array(0), shade = new Uint8Array(0);

  function readColors() {
    const css = getComputedStyle(document.documentElement);
    shades = Array.from({ length: SHADES }, (_, i) => css.getPropertyValue(`--p${i}`).trim());
    accent = css.getPropertyValue("--accent").trim();
    ground = css.getPropertyValue("--bg").trim();
  }

  function layout() {
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = width < 640 ? 9 : 12;
    font = `500 ${size}px "Google Sans Code Variable", ui-monospace, monospace`;
    ctx!.font = font;
    cw = ctx!.measureText("0".repeat(100)).width / 100;
    lh = Math.round(size * 1.16);
    cols = Math.ceil(width / cw);
    rows = Math.floor(height / lh);
    hours = width < 640 ? 22 : 30;
    glyph = new Uint8Array(cols * rows);
    shade = new Uint8Array(cols * rows);
  }

  // Row on screen for a price at a distance in days
  // Every day is its own ridge line: highest at the day, lower in between
  const crest = (day: number) => 0.62 + 0.38 * Math.abs(Math.cos(Math.PI * day)) ** 1.5;
  const scaleAt = (z: number) => 1 / (1 + z * 0.17);
  const rowOf = (p: number, s: number) => rows * (0.1 + 0.98 * s) - p * rows * 0.66 * s;

  function drawLand(first: number) {
    glyph.fill(0);
    for (let c = 0; c < cols; c++) {
      let top = rows;
      for (let i = 0; i < STEPS && top > 0; i++) {
        const z = (i / STEPS) ** 1.5 * DAYS;
        const s = scaleAt(z);
        const hour = 13 + ((c / cols - 0.5) * hours) / s;
        const lift = crest(first + z);
        const p = price(hour, first + z) * lift;
        const y = Math.max(0, Math.round(rowOf(p, s)));
        if (y >= top) continue;
        // light comes from the left, so slopes that climb to the right are bright
        const slope = p - price(hour - 0.7, first + z) * lift + (lift - crest(first + z + 0.12)) * 0.5;
        const far = z / DAYS;
        const light = clamp(0.42 + slope * 3.2 + p * 0.3 - far * 0.35);
        const g = 1 + Math.round(light * (GLYPHS.length - 1));
        const k = Math.round(clamp(p * 1.15 - far * 0.45) * (SHADES - 1));
        for (let r = y; r < top; r++) {
          glyph[r * cols + c] = g;
          shade[r * cols + c] = k;
        }
        top = y;
      }
    }
  }

  function paintLand() {
    ctx!.fillStyle = ground;
    ctx!.fillRect(0, 0, canvas.width, canvas.height);
    ctx!.font = font;
    ctx!.textBaseline = "top";
    // one string per row and shade: far fewer calls than one per character
    for (let k = 0; k < SHADES; k++) {
      ctx!.fillStyle = shades[k];
      for (let r = 0; r < rows; r++) {
        let line = "", used = false;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const on = glyph[i] > 0 && shade[i] === k;
          line += on ? GLYPHS[glyph[i] - 1] : " ";
          used ||= on;
        }
        if (used) ctx!.fillText(line, 0, r * lh);
      }
    }
  }

  function paintBattery(first: number, seconds: number) {
    const s = scaleAt(BATTERY_DAY);
    const now = (6 + (seconds / SECONDS_PER_LAP) * 24) % 24;
    const place = (h: number) => {
      const x = ((((h - 13) * s) / hours) + 0.5) * cols * cw;
      return [x, rowOf(price(h, first + BATTERY_DAY) * crest(first + BATTERY_DAY), s) * lh] as const;
    };
    ctx!.fillStyle = accent;
    for (let h = Math.max(0, now - 7); h < now; h += 0.28) {
      const [x, y] = place(h);
      ctx!.globalAlpha = 0.15 + 0.75 * (1 - (now - h) / 7);
      ctx!.beginPath();
      ctx!.arc(x, y, 1.7, 0, 7);
      ctx!.fill();
    }
    ctx!.globalAlpha = 1;
    const [x, y] = place(now);
    ctx!.beginPath();
    ctx!.arc(x, y, 6, 0, 7);
    ctx!.fill();

    const p = price(now, first + BATTERY_DAY);
    const state = p < 0.24 ? "charging" : p > 0.52 ? "discharging" : "waiting";
    const text = `${String(Math.floor(now)).padStart(2, "0")}:00  €${Math.round(p * 160)}/MWh  ${state}`;
    if (readout.textContent !== text) readout.textContent = text;
  }

  function draw(seconds: number) {
    const first = 3 + seconds * DAYS_PER_SECOND;
    drawLand(first);
    paintLand();
    paintBattery(first, seconds);
  }

  let raf = 0, last = 0, clock = 0, visible = true;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const gap = now - last;
    if (gap < FRAME_MS - 3) return;
    last = now;
    clock += Math.min(gap, 100) / 1000; // don't jump after a pause
    draw(clock);
  }
  const STILL = 14.6; // a frame with the battery on the evening peak
  function run() {
    cancelAnimationFrame(raf);
    if (reduced.matches) draw(STILL);
    else if (visible) raf = requestAnimationFrame(frame);
  }

  readColors();
  layout();
  draw(reduced.matches ? STILL : 0);
  run();

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(canvas);
  new ResizeObserver(() => { layout(); draw(reduced.matches ? STILL : clock); }).observe(canvas);
  reduced.addEventListener("change", run);
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    readColors();
    draw(reduced.matches ? STILL : clock);
  });
}
