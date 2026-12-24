import { useEffect, useRef } from "react";

/**
 * Decorative rotating globe, drawn live on a <canvas> so the continents
 * (a dot grid built from a tiny land mask) turn slowly while the orbit
 * rings, pedestal and service-area pins stay in place. Real EduErpee
 * places are marked: Azamgarh (HQ), Delhi NCR, UAE and Europe.
 *
 * Progressive enhancement: the parent shows a static image first (good for
 * LCP and no-JS); this canvas only starts after the page has loaded, only
 * while it is on screen and the tab is visible, and never for visitors who
 * prefer reduced motion. `onReady` lets the parent hide the static image.
 */

const W = 1200;
const H = 1100;
const CX = 600;
const CY = 500;
const R = 390;
const LAT0 = (18 * Math.PI) / 180;
const START_LON = 42;
const PY = CY + R + 75;

const PLACES = {
  azamgarh: [26.07, 83.18],
  delhi: [28.61, 77.21],
  uae: [25.2, 55.3],
  eu: [50.11, 8.68],
  usa: [40.7, -74.0],
} as const;

const rgba = (hex: string, a = 1) => {
  const h = hex.replace("#", "");
  return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
};

function ellipsePath(c: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, rot = 0) {
  c.save();
  c.translate(cx, cy);
  c.rotate(rot);
  c.scale(rx, ry);
  c.beginPath();
  c.arc(0, 0, 1, 0, Math.PI * 2);
  c.restore();
}

function radialAt(c: CanvasRenderingContext2D, x: number, y: number, r: number, stops: [number, string][]) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  return g;
}

const RINGS: [number, number, number][] = [
  [520, 150, (-18 * Math.PI) / 180],
  [470, 118, (22 * Math.PI) / 180],
];

function ringHalf(c: CanvasRenderingContext2D, rx: number, ry: number, rot: number, front: boolean, lw: number, col: string) {
  c.save();
  c.translate(CX, CY);
  c.rotate(rot);
  c.scale(rx, ry);
  c.beginPath();
  if (front) c.arc(0, 0, 1, 0, Math.PI);
  else c.arc(0, 0, 1, Math.PI, Math.PI * 2);
  c.restore();
  c.lineWidth = lw;
  c.strokeStyle = col;
  c.stroke();
}

function ringPoint(rx: number, ry: number, rot: number, t: number): [number, number] {
  const x = rx * Math.cos(t);
  const y = ry * Math.sin(t);
  return [CX + x * Math.cos(rot) - y * Math.sin(rot), CY + x * Math.sin(rot) + y * Math.cos(rot)];
}

function disc(
  c: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  th: number,
  top: [string, string],
  side: [string, string, string],
) {
  c.beginPath();
  c.moveTo(cx - rx, cy);
  c.lineTo(cx - rx, cy + th);
  c.ellipse(cx, cy + th, rx, ry, 0, Math.PI, 0, true);
  c.lineTo(cx + rx, cy);
  c.closePath();
  const lg = c.createLinearGradient(cx - rx, 0, cx + rx, 0);
  lg.addColorStop(0, side[0]);
  lg.addColorStop(0.5, side[1]);
  lg.addColorStop(1, side[2]);
  c.fillStyle = lg;
  c.fill();
  ellipsePath(c, cx, cy, rx, ry);
  const g = c.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
  g.addColorStop(0, top[0]);
  g.addColorStop(1, top[1]);
  c.fillStyle = g;
  c.fill();
  c.lineWidth = 1.5;
  c.strokeStyle = "rgba(255,255,255,0.9)";
  c.stroke();
}

/** Pedestal, floor glow, back half of the orbit rings and the halo. */
function paintBackLayer(c: CanvasRenderingContext2D) {
  c.save();
  c.translate(CX, PY + 25);
  c.scale(1, 0.18);
  c.fillStyle = radialAt(c, 0, 0, 520, [
    [0, rgba("#FFB067", 0.55)],
    [0.55, rgba("#FF9A4D", 0.18)],
    [1, rgba("#FF9A4D", 0)],
  ]);
  c.fillRect(-600, -600, 1200, 1200);
  c.restore();
  for (const [rx, ry, a, lw] of [
    [560, 92, 0.55, 2.2],
    [485, 78, 0.8, 2.6],
    [420, 66, 0.5, 1.6],
  ] as const) {
    ellipsePath(c, CX, PY + 28, rx, ry);
    const lg = c.createLinearGradient(CX - rx, 0, CX + rx, 0);
    lg.addColorStop(0, rgba("#FF8A3D", 0));
    lg.addColorStop(0.5, rgba("#FF7A1F", a));
    lg.addColorStop(1, rgba("#FF8A3D", 0));
    c.lineWidth = lw;
    c.strokeStyle = lg;
    c.stroke();
  }
  disc(c, CX, PY, 365, 66, 26, [rgba("#FFFFFF"), rgba("#D5DEEE")], [rgba("#C3CFE3"), rgba("#E9EEF7"), rgba("#B9C6DC")]);
  disc(c, CX, PY - 18, 300, 52, 20, [rgba("#FFFFFF"), rgba("#DDE5F2")], [rgba("#BFCBE0"), rgba("#EDF1F8"), rgba("#B4C2D9")]);
  ellipsePath(c, CX, PY - 18, 268, 43);
  const rim = c.createLinearGradient(CX - 268, 0, CX + 268, 0);
  rim.addColorStop(0, rgba("#FF8A3D", 0));
  rim.addColorStop(0.5, rgba("#FF7A1F", 0.95));
  rim.addColorStop(1, rgba("#FF8A3D", 0));
  c.lineWidth = 3;
  c.strokeStyle = rim;
  c.stroke();
  c.save();
  c.translate(CX, PY - 24);
  c.scale(1, 0.16);
  c.fillStyle = radialAt(c, 0, 0, 230, [
    [0, rgba("#7FB6F5", 0.55)],
    [1, rgba("#7FB6F5", 0)],
  ]);
  c.fillRect(-300, -300, 600, 600);
  c.restore();
  for (const [rx, ry, rot] of RINGS) ringHalf(c, rx, ry, rot, false, 1.6, rgba("#FF8A3D", 0.55));
  c.fillStyle = radialAt(c, CX, CY, R * 1.28, [
    [0.74, rgba("#9CCBFF", 0.55)],
    [0.86, rgba("#CFE6FF", 0.22)],
    [1, rgba("#E8F3FF", 0)],
  ]);
  c.fillRect(0, 0, W, H);
}

/** Ocean-blue sphere (static; only the dots and lines on it move). */
function paintBodyLayer(c: CanvasRenderingContext2D) {
  c.save();
  c.beginPath();
  c.arc(CX, CY, R, 0, Math.PI * 2);
  c.clip();
  const g = c.createRadialGradient(CX - R * 0.32, CY - R * 0.38, R * 0.05, CX + R * 0.1, CY + R * 0.1, R * 1.12);
  g.addColorStop(0, "#CDE6FF");
  g.addColorStop(0.18, "#8FC0F4");
  g.addColorStop(0.45, "#4B8FE0");
  g.addColorStop(0.75, "#2A62BE");
  g.addColorStop(1, "#1A3F8C");
  c.fillStyle = g;
  c.fillRect(CX - R, CY - R, R * 2, R * 2);
  c.restore();
}

/** Terminator shading, rim light and specular highlight (static). */
function paintShadeLayer(c: CanvasRenderingContext2D) {
  c.save();
  c.beginPath();
  c.arc(CX, CY, R, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = radialAt(c, CX - R * 0.18, CY - R * 0.22, R * 1.15, [
    [0.55, "rgba(13,38,102,0)"],
    [1, "rgba(10,31,92,0.55)"],
  ]);
  c.fillRect(CX - R, CY - R, R * 2, R * 2);
  c.restore();
  c.beginPath();
  c.arc(CX, CY, R, 0, Math.PI * 2);
  c.lineWidth = 2;
  c.strokeStyle = "rgba(255,255,255,0.55)";
  c.stroke();
  c.save();
  c.beginPath();
  c.arc(CX, CY, R - 2, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = radialAt(c, CX - R * 0.38, CY - R * 0.5, R * 0.55, [
    [0, "rgba(255,255,255,0.5)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  c.fillRect(CX - R, CY - R, R * 2, R * 2);
  c.restore();
}

/** Front half of the orbit rings, drawn over the globe. */
function paintFrontLayer(c: CanvasRenderingContext2D) {
  for (const [rx, ry, rot] of RINGS) ringHalf(c, rx, ry, rot, true, 2.4, rgba("#FF7A1F", 0.9));
  const nodes: [number, number, number, number[]][] = [
    [RINGS[0][0], RINGS[0][1], RINGS[0][2], [0.35, 2.5, 4.6]],
    [RINGS[1][0], RINGS[1][1], RINGS[1][2], [1.2, 3.6, 5.5]],
  ];
  for (const [rx, ry, rot, ts] of nodes) {
    for (const t of ts) {
      const [x, y] = ringPoint(rx, ry, rot, t);
      c.fillStyle = radialAt(c, x, y, 14, [
        [0, rgba("#FFB067", 0.9)],
        [1, rgba("#FF7A1F", 0)],
      ]);
      c.fillRect(x - 14, y - 14, 28, 28);
      c.beginPath();
      c.arc(x, y, 4.5, 0, Math.PI * 2);
      c.fillStyle = rgba("#FF8A3D");
      c.fill();
    }
  }
}

interface ArcPoint {
  la: number;
  lo: number;
  lift: number;
}

function greatCircle(lat1: number, lon1: number, lat2: number, lon2: number, n = 60): ArcPoint[] {
  const r = (d: number) => (d * Math.PI) / 180;
  const v = (la: number, lo: number): [number, number, number] => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  const v1 = v(r(lat1), r(lon1));
  const v2 = v(r(lat2), r(lon2));
  const dot = Math.min(1, Math.max(-1, v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]));
  const om = Math.acos(dot);
  const out: ArcPoint[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = Math.sin((1 - t) * om) / Math.sin(om);
    const b = Math.sin(t * om) / Math.sin(om);
    const x = a * v1[0] + b * v2[0];
    const y = a * v1[1] + b * v2[1];
    const z = a * v1[2] + b * v2[2];
    out.push({ la: Math.asin(z), lo: Math.atan2(y, x), lift: 1 + 0.1 * Math.sin(Math.PI * t) });
  }
  return out;
}

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export function RotatingGlobe({ onReady, className = "" }: { onReady?: () => void; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let raf = 0;
    let visible = true;
    let lon0 = START_LON;
    let last = 0;
    let lastDraw = 0;
    let observer: IntersectionObserver | undefined;
    let stopped = false;

    const start = async () => {
      const mask = await new Promise<ImageData | null>((resolve) => {
        const img = new Image();
        img.onload = () => {
          const mc = document.createElement("canvas");
          mc.width = img.width;
          mc.height = img.height;
          const mctx = mc.getContext("2d", { willReadFrequently: true });
          if (!mctx) return resolve(null);
          mctx.drawImage(img, 0, 0);
          resolve(mctx.getImageData(0, 0, img.width, img.height));
        };
        img.onerror = () => resolve(null);
        img.src = "/land-mask.png";
      });
      if (cancelled || !mask) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Land dots: a Fibonacci sphere sampled against the land mask.
      const N = 20000;
      const lats: number[] = [];
      const lons: number[] = [];
      for (let i = 0; i < N; i++) {
        const k = i + 0.5;
        const phi = Math.acos(1 - (2 * k) / N);
        const th = Math.PI * (1 + Math.sqrt(5)) * k;
        const latD = 90 - (phi * 180) / Math.PI;
        const lonD = ((((th * 180) / Math.PI + 180) % 360) + 360) % 360 - 180;
        const mx = Math.floor(((lonD + 180) / 360) * mask.width) % mask.width;
        const my = Math.min(mask.height - 1, Math.max(0, Math.floor(((90 - latD) / 180) * mask.height)));
        if (mask.data[(my * mask.width + mx) * 4] > 127) {
          lats.push((latD * Math.PI) / 180);
          lons.push((lonD * Math.PI) / 180);
        }
      }
      const count = lats.length;
      const sinLat = Float32Array.from(lats, Math.sin);
      const cosLat = Float32Array.from(lats, Math.cos);
      const lonArr = Float32Array.from(lons);
      const sinP0 = Math.sin(LAT0);
      const cosP0 = Math.cos(LAT0);

      const deg = (d: number) => (d * Math.PI) / 180;
      const arcs = (["delhi", "uae", "eu", "usa"] as const).map((k) =>
        greatCircle(PLACES.azamgarh[0], PLACES.azamgarh[1], PLACES[k][0], PLACES[k][1]),
      );

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 560;
      const pxW = Math.round(Math.min(W, cssW * dpr));
      const scale = pxW / W;
      canvas.width = pxW;
      canvas.height = Math.round(H * scale);

      const makeLayer = (paint: (c: CanvasRenderingContext2D) => void) => {
        const oc = document.createElement("canvas");
        oc.width = canvas.width;
        oc.height = canvas.height;
        const c = oc.getContext("2d");
        if (c) {
          c.scale(scale, scale);
          paint(c);
        }
        return oc;
      };
      const back = makeLayer(paintBackLayer);
      const front = makeLayer(paintFrontLayer);
      const body = makeLayer(paintBodyLayer);
      const shade = makeLayer(paintShadeLayer);

      const buckets = 8;
      const draw = (time: number) => {
        const l0 = deg(lon0);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(back, 0, 0);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);

        // Globe body (cached) + clip for the moving parts
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(body, 0, 0);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.save();
        ctx.beginPath();
        ctx.arc(CX, CY, R, 0, Math.PI * 2);
        ctx.clip();

        // Graticule
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = "rgba(255,255,255,0.13)";
        const proj = (la: number, lo: number): [number, number, number] => {
          const c = sinP0 * Math.sin(la) + cosP0 * Math.cos(la) * Math.cos(lo - l0);
          const x = Math.cos(la) * Math.sin(lo - l0);
          const y = cosP0 * Math.sin(la) - sinP0 * Math.cos(la) * Math.cos(lo - l0);
          return [CX + R * x, CY - R * y, c];
        };
        ctx.beginPath();
        for (let lat = -60; lat < 90; lat += 30) {
          let started = false;
          for (let lo = -180; lo <= 180; lo += 4) {
            const [x, y, c] = proj(deg(lat), deg(lo));
            if (c > 0) {
              if (started) ctx.lineTo(x, y);
              else ctx.moveTo(x, y);
              started = true;
            } else started = false;
          }
        }
        for (let lon = -180; lon < 180; lon += 30) {
          let started = false;
          for (let lat = -90; lat <= 90; lat += 4) {
            const [x, y, c] = proj(deg(lat), deg(lon));
            if (c > 0) {
              if (started) ctx.lineTo(x, y);
              else ctx.moveTo(x, y);
              started = true;
            } else started = false;
          }
        }
        ctx.stroke();

        // Land dots, grouped into brightness buckets to keep draw calls low
        const paths: Path2D[] = Array.from({ length: buckets }, () => new Path2D());
        for (let i = 0; i < count; i++) {
          const dl = lonArr[i] - l0;
          const cc = sinP0 * sinLat[i] + cosP0 * cosLat[i] * Math.cos(dl);
          if (cc <= 0.02) continue;
          const x = CX + R * cosLat[i] * Math.sin(dl);
          const y = CY - R * (cosP0 * sinLat[i] - sinP0 * cosLat[i] * Math.cos(dl));
          const b = Math.min(buckets - 1, Math.floor(cc * buckets));
          const r = 0.9 + 1.35 * ((b + 0.5) / buckets);
          paths[b].moveTo(x + r, y);
          paths[b].arc(x, y, r, 0, Math.PI * 2);
        }
        for (let b = 0; b < buckets; b++) {
          const cc = (b + 0.5) / buckets;
          ctx.fillStyle = `rgba(255,255,255,${0.28 + 0.72 * Math.pow(cc, 0.8)})`;
          ctx.fill(paths[b]);
        }

        ctx.restore();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(shade, 0, 0);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);

        // Network arcs from Azamgarh
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "rgba(255,158,69,0.95)";
        for (const arc of arcs) {
          ctx.beginPath();
          let started = false;
          for (const p of arc) {
            const [lx, ly, c] = (() => {
              const cc = sinP0 * Math.sin(p.la) + cosP0 * Math.cos(p.la) * Math.cos(p.lo - l0);
              const x = Math.cos(p.la) * Math.sin(p.lo - l0);
              const y = cosP0 * Math.sin(p.la) - sinP0 * Math.cos(p.la) * Math.cos(p.lo - l0);
              return [CX + R * p.lift * x, CY - R * p.lift * y, cc] as const;
            })();
            if (c > 0.02) {
              if (started) ctx.lineTo(lx, ly);
              else ctx.moveTo(lx, ly);
              started = true;
            } else started = false;
          }
          ctx.stroke();
        }

        // Pins with a soft pulse
        const pulse = (Math.sin(time / 420) + 1) / 2;
        for (const key of ["azamgarh", "delhi", "uae", "eu"] as const) {
          const [x, y, c] = proj(deg(PLACES[key][0]), deg(PLACES[key][1]));
          if (c <= 0.02) continue;
          const fade = Math.min(1, c * 5);
          const big = key === "azamgarh";
          ctx.globalAlpha = fade;
          ctx.fillStyle = radialAt(ctx, x, y, 26, [
            [0, "rgba(255,176,103,0.85)"],
            [1, "rgba(255,122,31,0)"],
          ]);
          ctx.fillRect(x - 26, y - 26, 52, 52);
          ctx.beginPath();
          ctx.arc(x, y, big ? 8 : 6, 0, Math.PI * 2);
          ctx.fillStyle = "#FF7A1F";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, y, (big ? 13 : 10) + pulse * 7, 0, Math.PI * 2);
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = `rgba(255,255,255,${0.9 - pulse * 0.6})`;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(front, 0, 0);
      };

      const loop = (t: number) => {
        if (cancelled || stopped) return;
        if (visible && !document.hidden && t - lastDraw >= 33) {
          // first frame after (re)starting: advance by one tick, not the whole pause
          const dt = last === 0 ? 0.033 : (t - lastDraw) / 1000;
          last = 1;
          lastDraw = t;
          // ~60 s per turn, slowing down while India faces the viewer
          const d = Math.abs((((lon0 - 70) % 360) + 540) % 360 - 180);
          const speed = 6 * (0.35 + 0.65 * smooth(0, 60, 180 - d));
          lon0 = (lon0 + speed * Math.min(0.1, dt)) % 360;
          draw(t);
        }
        raf = requestAnimationFrame(loop);
      };

      draw(0);
      onReady?.();
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) last = 0;
        },
        { threshold: 0.05 },
      );
      observer.observe(canvas);
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (cancelled) return;
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
      if (ric) ric(() => void start(), { timeout: 2500 });
      else window.setTimeout(() => void start(), 600);
    };
    if (document.readyState === "complete") kick();
    else window.addEventListener("load", kick, { once: true });

    return () => {
      cancelled = true;
      stopped = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("load", kick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
