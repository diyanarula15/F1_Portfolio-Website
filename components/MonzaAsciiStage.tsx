import React, { useCallback, useEffect, useRef, useState } from 'react';

type SeasonSelection = 'auto' | 'morning' | 'autumn' | 'winter';
type ActiveSeason = 'morning' | 'autumn' | 'winter';
type CodeSection = ActiveSeason | 'flyby';

// Fine-grain woven ASCII matrix (zero chunkiness — crisp gallery mosaic)
const COLS = 96;
const ROWS = 54;
const CELL_COUNT = COLS * ROWS;

// Compact sleek Ferrari SF-26 sprite resolution (proportionate to the panoramic Monza window)
const CAR_W = 44;
const CAR_H = 13;
const CAR_TOP_ROW = 31;

// Density-ordered subtle ASCII texture characters
const GLYPHS = [' ', '.', ':', '-', '=', '+', '*', '#', '%', '@'];

// Timing for cinematic high-speed Monza flyby passes
const LAP_CYCLE = 5.4;    // seconds between lap passes
const PASS_DURATION = 2.6; // seconds car actively streaks across the window

interface CodeLine {
  num: number;
  text: string;
  kind: 'comment' | 'def' | 'code';
  section: CodeSection;
}

const PYTHON_LINES: CodeLine[] = [
  // Morning (lines 0..4)
  { num: 84, text: '# monza · morning — sunlit pines & volumetric rays', kind: 'comment', section: 'morning' },
  { num: 85, text: 'def atmosphere(t, season):', kind: 'def', section: 'morning' },
  { num: 86, text: '    sky  = blend(MORNING_SKY, AUTUMN_SKY, smooth(season))', kind: 'code', section: 'morning' },
  { num: 87, text: '    rays = sunbeams(XX, YY, angle=0.56, t=t) * 0.38', kind: 'code', section: 'morning' },
  { num: 88, text: '    return clip(sky + rays * TRAVERTINE_GLOW, 0, 255)', kind: 'code', section: 'morning' },
  // Autumn (lines 5..9)
  { num: 122, text: '# monza · autumn — copper canopy & drifting leaves', kind: 'comment', section: 'autumn' },
  { num: 123, text: 'def autumn_foliage(self, img, t):', kind: 'def', section: 'autumn' },
  { num: 124, text: '    sway = 0.65 * sin(t * 1.4 + XX * 0.18)', kind: 'code', section: 'autumn' },
  { num: 125, text: '    img[self.canopy] = blend(COPPER, AMBER, self.noise)', kind: 'code', section: 'autumn' },
  { num: 126, text: '    self.drift_leaves(wind=sway, downforce=self.wake)', kind: 'code', section: 'autumn' },
  // Winter (lines 10..14)
  { num: 164, text: '# fiorano · winter — frost mist & falling snow', kind: 'comment', section: 'winter' },
  { num: 165, text: 'def snowfall(self, img, t):', kind: 'def', section: 'winter' },
  { num: 166, text: '    mist  = smooth((YY - 0.25) / 0.50) * FROST_HAZE', kind: 'code', section: 'winter' },
  { num: 167, text: '    flake = drift_snow(t, wind=-0.28, count=72)', kind: 'code', section: 'winter' },
  { num: 168, text: '    return blend(img, mist, 0.22) + flake', kind: 'code', section: 'winter' },
  // Flyby (lines 15..19)
  { num: 204, text: '# scuderia sf-26 — high-speed pit-wall flyby pass', kind: 'comment', section: 'flyby' },
  { num: 205, text: 'def sf26_flyby(self, img, u):', kind: 'def', section: 'flyby' },
  { num: 206, text: '    x = lerp(W + 6, -CAR_W, u + 0.085 * sin(2 * pi * u))', kind: 'code', section: 'flyby' },
  { num: 207, text: '    self.composite_car(img, x, wheel_rpm=18400)', kind: 'code', section: 'flyby' },
  { num: 208, text: '    self.emit_skid_sparks(x + 36, wake_vortex=True)', kind: 'code', section: 'flyby' },
];

const SECTION_SCROLL_INDEX: Record<CodeSection, number> = {
  morning: 0,
  autumn: 5,
  winter: 10,
  flyby: 15,
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  kind: 'spark' | 'leaf' | 'snow' | 'mote';
  tone: number;
}

interface CarSprite {
  mat: Uint8Array;
  shade: Float32Array;
  frontWheel: { cx: number; cy: number; r: number };
  rearWheel: { cx: number; cy: number; r: number };
}

/**
 * Supersampled 4x sleek Scuderia Ferrari SF-26 side-profile sprite (44 x 13 ASCII cells)
 * facing left so it zooms dynamically across the Monza observation window.
 */
function buildSleekCarSprite(): CarSprite {
  const mat = new Uint8Array(CAR_W * CAR_H);
  const shade = new Float32Array(CAR_W * CAR_H);

  const S = 4;
  const W = CAR_W * S;
  const H = CAR_H * S;
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const ctx = off.getContext('2d', { willReadFrequently: true });

  const frontWheel = { cx: 11.4, cy: 9.6, r: 2.75 };
  const rearWheel = { cx: 32.8, cy: 9.4, r: 2.95 };

  if (ctx) {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.scale(W / 440, H / 130);

    const setMat = (m: number, sh = 190) => {
      ctx.fillStyle = `rgb(${m * 20}, ${sh}, 40)`;
      ctx.strokeStyle = `rgb(${m * 20}, ${sh}, 40)`;
    };

    // 1. Carbon Venturi Floor & Rear Diffuser (mat 5)
    setMat(5, 115);
    ctx.beginPath();
    ctx.moveTo(64, 108);
    ctx.lineTo(380, 108);
    ctx.lineTo(404, 96);
    ctx.lineTo(406, 116);
    ctx.lineTo(64, 116);
    ctx.closePath();
    ctx.fill();

    // 2. Low Sweeping Front Wing (mat 5 + Rosso upper element mat 1)
    setMat(5, 130);
    ctx.beginPath();
    ctx.moveTo(8, 102);
    ctx.lineTo(74, 94);
    ctx.lineTo(78, 114);
    ctx.lineTo(10, 114);
    ctx.closePath();
    ctx.fill();

    setMat(1, 225);
    ctx.beginPath();
    ctx.moveTo(16, 98);
    ctx.lineTo(72, 88);
    ctx.lineTo(74, 99);
    ctx.lineTo(18, 106);
    ctx.closePath();
    ctx.fill();

    // 3. Rear Wing Endplate, Mainplane & Rosso DRS Upper Flap
    setMat(5, 125);
    ctx.fillRect(368, 56, 12, 50);
    ctx.beginPath();
    ctx.moveTo(380, 32);
    ctx.lineTo(432, 26);
    ctx.lineTo(426, 84);
    ctx.lineTo(382, 84);
    ctx.closePath();
    ctx.fill();

    setMat(1, 235);
    ctx.beginPath();
    ctx.moveTo(382, 34);
    ctx.lineTo(430, 28);
    ctx.lineTo(428, 46);
    ctx.lineTo(384, 50);
    ctx.closePath();
    ctx.fill();

    // Modena gold rear-wing trim (mat 4) & FIA ERS Rain LED (mat 10)
    setMat(4, 240);
    ctx.fillRect(390, 62, 32, 7);
    setMat(10, 255);
    ctx.fillRect(398, 90, 12, 18);

    // 4. Sculpted Rosso Maranello Monocoque & Engine Cover (mat 1)
    setMat(1, 210);
    ctx.beginPath();
    ctx.moveTo(28, 104);
    ctx.bezierCurveTo(72, 88, 122, 74, 174, 66);
    ctx.lineTo(214, 60);
    ctx.lineTo(240, 68);
    ctx.lineTo(274, 62);
    ctx.bezierCurveTo(286, 36, 304, 28, 326, 30);
    ctx.lineTo(372, 42);
    ctx.bezierCurveTo(388, 50, 396, 72, 400, 94);
    ctx.lineTo(378, 108);
    ctx.lineTo(74, 108);
    ctx.closePath();
    ctx.fill();

    // 5. Sunlit Glossy Top Lacquer Highlight (mat 2)
    setMat(2, 250);
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(48, 96);
    ctx.bezierCurveTo(108, 78, 158, 68, 214, 62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(304, 34);
    ctx.lineTo(368, 46);
    ctx.stroke();

    // 6. Sculpted Sidepod Shadow (mat 3)
    setMat(3, 150);
    ctx.beginPath();
    ctx.moveTo(194, 78);
    ctx.bezierCurveTo(242, 74, 294, 78, 342, 92);
    ctx.lineTo(336, 108);
    ctx.lineTo(188, 108);
    ctx.closePath();
    ctx.fill();

    // 7. Giallo Modena Heritage Stripe & T-Cam (mat 4)
    setMat(4, 242);
    ctx.beginPath();
    ctx.moveTo(78, 88);
    ctx.lineTo(196, 72);
    ctx.lineTo(198, 80);
    ctx.lineTo(80, 96);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(304, 42);
    ctx.lineTo(366, 54);
    ctx.lineTo(364, 62);
    ctx.lineTo(300, 50);
    ctx.closePath();
    ctx.fill();

    setMat(4, 245);
    ctx.fillRect(304, 16, 20, 8);
    setMat(5, 130);
    ctx.fillRect(310, 22, 8, 10);

    // 8. Ivory Helmet + Matte Carbon Halo (mat 9 + mat 5)
    setMat(9, 248);
    ctx.beginPath();
    ctx.arc(252, 54, 13, 0, Math.PI * 2);
    ctx.fill();
    setMat(5, 135);
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(208, 62);
    ctx.quadraticCurveTo(242, 34, 282, 52);
    ctx.stroke();

    // Crisp ivory accent (#15 flash)
    setMat(9, 245);
    ctx.fillRect(320, 66, 22, 14);

    ctx.restore();

    const data = ctx.getImageData(0, 0, W, H).data;
    for (let r = 0; r < CAR_H; r++) {
      for (let c = 0; c < CAR_W; c++) {
        const idx = ((r * S + 2) * W + (c * S + 2)) * 4;
        if (data[idx + 3] > 85) {
          mat[r * CAR_W + c] = Math.max(1, Math.min(10, Math.round(data[idx] / 20)));
          shade[r * CAR_W + c] = data[idx + 1] / 255;
        }
      }
    }

    // Analytical Pirelli Wheels with crisp yellow rim rings
    for (const wh of [frontWheel, rearWheel]) {
      for (let r = Math.max(0, Math.floor(wh.cy - wh.r - 1)); r <= Math.min(CAR_H - 1, Math.ceil(wh.cy + wh.r + 1)); r++) {
        for (let c = Math.max(0, Math.floor(wh.cx - wh.r - 1)); c <= Math.min(CAR_W - 1, Math.ceil(wh.cx + wh.r + 1)); c++) {
          const dx = c - wh.cx;
          const dy = (r - wh.cy) * 1.06;
          const d = Math.hypot(dx, dy);
          const ci = r * CAR_W + c;
          if (d <= wh.r) {
            if (d < wh.r * 0.28) {
              mat[ci] = 8;
              shade[ci] = 0.96;
            } else if (d < wh.r * 0.56) {
              mat[ci] = 5;
              shade[ci] = 0.55;
            } else if (d < wh.r * 0.78) {
              mat[ci] = 7;
              shade[ci] = 0.95;
            } else {
              mat[ci] = 6;
              shade[ci] = 0.42;
            }
          }
        }
      }
    }
  }

  return { mat, shade, frontWheel, rearWheel };
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(x: number): number {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hash2(x: number, y: number): number {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

export const MonzaAsciiStage: React.FC = () => {
  const glassRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [seasonSelection, setSeasonSelection] = useState<SeasonSelection>('auto');
  const seasonSelRef = useRef<SeasonSelection>('auto');

  const [codeSection, setCodeSection] = useState<CodeSection>('morning');
  const [hud, setHud] = useState({
    t: '0.00',
    season: 'morning' as ActiveSeason,
    speed: 0,
    passCount: 1,
    activePass: false,
  });

  const carSpriteRef = useRef<CarSprite | null>(null);

  const simRef = useRef({
    inView: true,
    reducedMotion: false,
    elapsed: 0.7, // Start just before initial flyby so car zooms right in on arrival!
    lapTimer: 0.55,
    passCount: 1,
    flybyHighlightUntil: 0,
    particles: [] as Particle[],
    // Precomputed organic Parco di Monza landscape
    farHill: new Float32Array(COLS),
    canopyMask: new Float32Array(CELL_COUNT),
    trunkMask: new Float32Array(CELL_COUNT),
    foliageNoise: new Float32Array(CELL_COUNT),
  });

  // Clicking the window glass or shade pull-tab launches a fresh high-speed SF-26 flyby!
  const triggerFlyby = useCallback(() => {
    const s = simRef.current;
    s.lapTimer = 0.02;
    s.passCount += 1;
    s.flybyHighlightUntil = s.elapsed + 2.8;
  }, []);

  useEffect(() => {
    seasonSelRef.current = seasonSelection;
  }, [seasonSelection]);

  // Main Sunlit Fine-Grain 30 FPS ASCII Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = glassRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const s = simRef.current;
    s.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!carSpriteRef.current) {
      carSpriteRef.current = buildSleekCarSprite();
    }
    const car = carSpriteRef.current;

    // 1. Precompute poetic Parco di Monza skyline: soft far hills + overarching Italian tree framing right edge
    for (let c = 0; c < COLS; c++) {
      s.farHill[c] =
        29.5 -
        Math.sin(c * 0.065 + 0.6) * 2.6 -
        Math.cos(c * 0.16) * 1.2 -
        Math.sin(c * 0.34) * 0.5;
    }

    s.canopyMask.fill(0);
    s.trunkMask.fill(0);

    // Iconic framing tree on right bank & sweeping bough across upper sky (poetic depth like a window view!)
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        s.foliageNoise[i] = hash2(c * 1.13, r * 1.37);

        // Right-edge park oak/pine trunk anchoring the foreground window edge (cols 86..95)
        const trunkCenter = 91.5 + Math.sin(r * 0.14) * 0.8;
        const trunkW = r > 32 ? 4.2 + (r - 32) * 0.18 : 3.2;
        if (r >= 6 && r <= 47 && Math.abs(c - trunkCenter) <= trunkW) {
          s.trunkMask[i] = 1 - Math.abs(c - trunkCenter) / (trunkW + 0.6);
        }

        // Graceful overarching branch curving from top-right across the upper window frame
        if (c >= 18 && c <= 92) {
          const tB = (c - 18) / 74;
          const bY = 5.5 + Math.pow(1 - tB, 1.8) * 12.5 - Math.sin(tB * Math.PI) * 4.5;
          const bThick = 0.6 + tB * 1.4;
          if (Math.abs(r - bY) <= bThick) {
            s.trunkMask[i] = Math.max(s.trunkMask[i], 0.85);
          }
        }
      }
    }

    // Soft organic Italian park foliage clusters along the arching bough & distant left pines
    const clusters = [
      { cx: 82, cy: 8, rx: 16, ry: 7.5 },
      { cx: 64, cy: 7, rx: 14, ry: 6.2 },
      { cx: 46, cy: 9, rx: 12, ry: 5.5 },
      { cx: 30, cy: 13, rx: 9.5, ry: 4.5 },
      { cx: 10, cy: 23, rx: 9, ry: 5.2 },
      { cx: 22, cy: 25, rx: 7.5, ry: 4.2 },
    ];
    for (const cl of clusters) {
      for (let r = Math.max(0, Math.floor(cl.cy - cl.ry - 2)); r <= Math.min(34, Math.ceil(cl.cy + cl.ry + 2)); r++) {
        for (let c = Math.max(0, Math.floor(cl.cx - cl.rx - 2)); c <= Math.min(COLS - 1, Math.ceil(cl.cx + cl.rx + 2)); c++) {
          const dx = (c - cl.cx) / cl.rx;
          const dy = (r - cl.cy) / cl.ry;
          const d = dx * dx + dy * dy;
          const n = hash2(c * 0.9, r * 1.1) * 0.48;
          if (d + n < 1.15) {
            const val = clamp(1 - (d + n * 0.5) * 0.72, 0.15, 1);
            s.canopyMask[r * COLS + c] = Math.max(s.canopyMask[r * COLS + c], val);
          }
        }
      }
    }

    // Seed gentle atmospheric particles (autumn leaves, winter snowflakes, morning sun motes)
    s.particles = [];
    for (let k = 0; k < 54; k++) {
      s.particles.push({
        x: Math.random() * COLS,
        y: Math.random() * ROWS,
        vx: -0.18 - Math.random() * 0.25,
        vy: 0.14 + Math.random() * 0.24,
        life: Math.random() * 80,
        maxLife: 70 + Math.random() * 60,
        kind: k < 22 ? 'leaf' : k < 44 ? 'snow' : 'mote',
        tone: Math.random(),
      });
    }

    // Offscreen low-res painterly backing canvas
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = COLS;
    glowCanvas.height = ROWS;
    const glowCtx = glowCanvas.getContext('2d');
    const glowImg = glowCtx ? glowCtx.createImageData(COLS, ROWS) : null;

    let canvasW = 540;
    let canvasH = 340;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = Math.max(280, Math.round(rect.width));
      canvasH = Math.max(220, Math.round(rect.height));
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        s.inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Zero-GC quantized color cache
    const colorCache = new Map<number, string>();
    const getColor = (r: number, g: number, b: number): string => {
      const rq = clamp(r, 0, 255) & 248;
      const gq = clamp(g, 0, 255) & 248;
      const bq = clamp(b, 0, 255) & 248;
      const key = (rq << 16) | (gq << 8) | bq;
      let str = colorCache.get(key);
      if (!str) {
        str = `rgb(${rq},${gq},${bq})`;
        if (colorCache.size > 4096) colorCache.clear();
        colorCache.set(key, str);
      }
      return str;
    };

    const cellR = new Float32Array(CELL_COUNT);
    const cellG = new Float32Array(CELL_COUNT);
    const cellB = new Float32Array(CELL_COUNT);
    const cellLuma = new Float32Array(CELL_COUNT);
    const cellPriority = new Uint8Array(CELL_COUNT); // 1 = car/spark/foliage emphasis

    let rafId = 0;
    let lastRender = 0;
    let lastHud = 0;
    const FRAME_MS = 1000 / 30;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!s.inView) return;
      if (now - lastRender < FRAME_MS - 1) return;
      const dt = Math.min(0.05, (now - lastRender) / 1000 || 1 / 30);
      lastRender = now;

      if (!s.reducedMotion) {
        s.elapsed += dt;
        s.lapTimer += dt;
        if (s.lapTimer >= LAP_CYCLE) {
          s.lapTimer -= LAP_CYCLE;
          s.passCount += 1;
        }
      }

      const t = s.elapsed;
      const manual = seasonSelRef.current;

      // Continuous seasonal blend weights (Morning -> Autumn -> Winter -> loop)
      let wMorn = 0;
      let wAut = 0;
      let wWin = 0;
      let seasonLabel: ActiveSeason = 'morning';

      if (manual === 'morning') {
        wMorn = 1;
        seasonLabel = 'morning';
      } else if (manual === 'autumn') {
        wAut = 1;
        seasonLabel = 'autumn';
      } else if (manual === 'winter') {
        wWin = 1;
        seasonLabel = 'winter';
      } else {
        const cycle = (t % 21) / 7; // 7s per season
        if (cycle < 1) {
          const b = smoothstep((cycle - 0.7) / 0.3);
          wMorn = 1 - b;
          wAut = b;
          seasonLabel = b > 0.5 ? 'autumn' : 'morning';
        } else if (cycle < 2) {
          const b = smoothstep((cycle - 1.7) / 0.3);
          wAut = 1 - b;
          wWin = b;
          seasonLabel = b > 0.5 ? 'winter' : 'autumn';
        } else {
          const b = smoothstep((cycle - 2.7) / 0.3);
          wWin = 1 - b;
          wMorn = b;
          seasonLabel = b > 0.5 ? 'morning' : 'winter';
        }
      }

      // Compute Ferrari SF-26 real-time zoom-across position!
      let carActive = false;
      let carX = COLS + 20;
      let carSpeedKmh = 0;

      if (s.reducedMotion) {
        // Respect reduced motion: place car calmly framed right of center
        carActive = true;
        carX = 28;
        carSpeedKmh = 318;
      } else if (s.lapTimer < PASS_DURATION) {
        carActive = true;
        const u = s.lapTimer / PASS_DURATION;
        // Cinematic monotonic flyby curve: crisp entry -> readable hero glide in sunbeams -> fast exit!
        const eased = u + 0.085 * Math.sin(u * Math.PI * 2);
        carX = lerp(COLS + 6, -CAR_W - 6, eased);
        const speedMul = 1 + 0.17 * Math.PI * Math.cos(u * Math.PI * 2);
        carSpeedKmh = Math.round(clamp(285 + speedMul * 36, 294, 344));
      }

      // Emit bouncing titanium skid-block sparks behind the zooming Ferrari!
      if (carActive && !s.reducedMotion && carX < COLS - 4 && carX + CAR_W > 4) {
        const diffuserX = carX + 35;
        const diffuserY = CAR_TOP_ROW + 11;
        for (let e = 0; e < 3; e++) {
          if (s.particles.length < 130) {
            s.particles.push({
              x: diffuserX + (Math.random() - 0.5) * 3,
              y: diffuserY + (Math.random() - 0.5) * 1.2,
              vx: 1.1 + Math.random() * 1.4,
              vy: -0.45 - Math.random() * 0.6,
              life: 0,
              maxLife: 16 + Math.random() * 18,
              kind: 'spark',
              tone: Math.random(),
            });
          }
        }
      }

      // Update drifting leaves, snowflakes, sun motes, and bouncing sparks
      if (!s.reducedMotion) {
        for (let k = s.particles.length - 1; k >= 0; k--) {
          const p = s.particles[k];
          p.life += 1;

          if (p.kind === 'spark') {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.09;
            if (p.y > 44.5) {
              p.y = 44.5;
              p.vy *= -0.48;
            }
            if (p.life > p.maxLife || p.x > COLS + 4) {
              s.particles.splice(k, 1);
            }
          } else {
            // Aerodynamic downforce swirl when the zooming Ferrari passes nearby!
            if (carActive) {
              const dx = p.x - (carX + CAR_W * 0.55);
              const dy = p.y - (CAR_TOP_ROW + 6);
              if (Math.abs(dx) < 16 && Math.abs(dy) < 14) {
                p.vx += 0.14;
                p.vy -= 0.12;
              }
            }

            if (p.kind === 'leaf') {
              p.x += p.vx + Math.sin(t * 2.2 + k) * 0.18;
              p.y += p.vy;
              p.vx = lerp(p.vx, -0.22, 0.05);
              p.vy = lerp(p.vy, 0.2, 0.05);
            } else if (p.kind === 'snow') {
              p.x += p.vx + Math.sin(t * 1.6 + k * 0.7) * 0.12;
              p.y += p.vy;
              p.vx = lerp(p.vx, -0.18, 0.05);
              p.vy = lerp(p.vy, 0.28, 0.05);
            } else {
              p.x += Math.sin(t * 0.7 + k) * 0.08 + 0.06;
              p.y += Math.cos(t * 0.9 + k) * 0.05;
            }

            if (p.y > ROWS || p.x < -4 || p.x > COLS + 4) {
              p.x = Math.random() * (COLS + 12);
              p.y = -2 - Math.random() * 6;
            }
          }
        }
      }

      // === 2. PAINT BRIGHT, LUMINOUS SUNLIT MONZA LANDSCAPE ===
      // Harmonized bright daylight palettes (inspired by @dwcminh.ascii + warm travertine bone!)
      const skyTopR = wMorn * 158 + wAut * 176 + wWin * 148;
      const skyTopG = wMorn * 194 + wAut * 200 + wWin * 170;
      const skyTopB = wMorn * 202 + wAut * 198 + wWin * 196;

      const skyHorR = wMorn * 246 + wAut * 244 + wWin * 224;
      const skyHorG = wMorn * 228 + wAut * 204 + wWin * 234;
      const skyHorB = wMorn * 194 + wAut * 152 + wWin * 244;

      const hillR = wMorn * 78 + wAut * 102 + wWin * 104;
      const hillG = wMorn * 106 + wAut * 88 + wWin * 116;
      const hillB = wMorn * 76 + wAut * 74 + wWin * 134;

      const trackR = wMorn * 92 + wAut * 76 + wWin * 126;
      const trackG = wMorn * 112 + wAut * 112 + wWin * 144;
      const trackB = wMorn * 118 + wAut * 122 + wWin * 164;

      const horizonRow = 31;
      const kerbRow = 46;
      const breezeShift = Math.sin(t * 1.4) * 0.8;

      cellPriority.fill(0);

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          let cr = 0;
          let cg = 0;
          let cb = 0;

          if (r < horizonRow) {
            const yf = smoothstep(r / horizonRow);
            cr = lerp(skyTopR, skyHorR, yf);
            cg = lerp(skyTopG, skyHorG, yf);
            cb = lerp(skyTopB, skyHorB, yf);

            // Soft luminous sun glow (upper left)
            const sunD = Math.hypot((c - 22) * 0.78, r - 11);
            const sunGlow = Math.exp(-sunD * 0.085) * (wMorn * 0.55 + wAut * 0.52 + wWin * 0.2);
            cr += sunGlow * 68;
            cg += sunGlow * 54;
            cb += sunGlow * 28;

            // Diagonal volumetric god-rays filtering through the park bough
            const rayAxis = c * 0.52 - r * 0.92 + Math.sin(t * 0.4) * 1.4;
            const beam =
              Math.pow(Math.max(0, Math.sin(rayAxis * 0.28)), 5) * 0.65 +
              Math.pow(Math.max(0, Math.sin(rayAxis * 0.17 + 2.1)), 7) * 0.35;
            const rayStrength = beam * (wMorn * 0.42 + wAut * 0.38 + wWin * 0.12);
            cr += rayStrength * 64;
            cg += rayStrength * 54;
            cb += rayStrength * 34;

            // Misty far Lombardy hillside ridge
            if (r >= s.farHill[c]) {
              const dapple = (s.foliageNoise[i] - 0.5) * 18;
              const mist = smoothstep((horizonRow - r) / 5);
              cr = lerp(cr, hillR + dapple, 0.72 - mist * 0.18);
              cg = lerp(cg, hillG + dapple * 0.8, 0.72 - mist * 0.18);
              cb = lerp(cb, hillB + dapple * 0.6, 0.72 - mist * 0.18);
            }

            // Minimalist distant Monza pit gantry on horizon (subtle architectural cue)
            if (r === 24 && c >= 42 && c <= 74) {
              cr = lerp(cr, 56, 0.75);
              cg = lerp(cg, 54, 0.75);
              cb = lerp(cb, 56, 0.75);
            } else if (r === 25 && c >= 48 && c <= 68 && (c - 48) % 5 === 0) {
              // Subtle red start gantry lights glow right before car arrives!
              const prePass = !carActive && s.lapTimer > LAP_CYCLE - 1.6;
              if (prePass) {
                cr = 236;
                cg = 48;
                cb = 56;
              } else {
                cr = lerp(cr, 72, 0.7);
                cg = lerp(cg, 62, 0.7);
                cb = lerp(cb, 62, 0.7);
              }
            }
          } else if (r < kerbRow) {
            // SHIMMERING MONZA STRAIGHT ASPHALT WITH SKY MIRROR & SPARKLES
            const tf = (r - horizonRow) / (kerbRow - horizonRow);
            const mirRow = clamp(Math.floor(horizonRow - (r - horizonRow) * 0.85), 0, horizonRow - 1);
            const mirIdx = mirRow * COLS + c;

            const wave = Math.sin(r * 1.1 + t * 2.4 + c * 0.14) * 0.5 + 0.5;
            const reflMix = (0.36 + wWin * 0.12) * (1 - tf * 0.35);
            cr = lerp(trackR, cellR[mirIdx], reflMix);
            cg = lerp(trackG, cellG[mirIdx], reflMix);
            cb = lerp(trackB, cellB[mirIdx], reflMix);

            // Subtle sunlit water/heat shimmer sparkles across tarmac
            const glintNoise = hash2(Math.floor(c + Math.sin(t * 0.8) * 2), r + Math.floor(t * 2.5) % 7);
            if (glintNoise > 0.945 && wave > 0.45) {
              cr = Math.min(255, cr + 95);
              cg = Math.min(255, cg + 92);
              cb = Math.min(255, cb + 78);
            }

            // Crisp horizon Armco rail
            if (r === horizonRow) {
              cr = lerp(cr, 232, 0.55);
              cg = lerp(cg, 226, 0.55);
              cb = lerp(cb, 218, 0.55);
            }
          } else if (r <= 47) {
            // CLASSIC MONZA ROSSO & WARM TRAVERTINE CHICANE KERB
            const kerbStripe = Math.floor(c / 6) % 2;
            if (kerbStripe === 0) {
              cr = lerp(188, 165, wWin * 0.4);
              cg = 46;
              cb = 52;
            } else {
              cr = 238;
              cg = 232;
              cb = 220;
            }
          } else {
            // WARM SUNLIT FOREGROUND PARK VERGE (meadow gold / autumn ochre / winter frost)
            const grain = (s.foliageNoise[i] - 0.5) * 24;
            const shadowDapple = Math.sin(c * 0.18 + t * 0.5) * 14;
            cr = wMorn * 168 + wAut * 196 + wWin * 210 + grain + shadowDapple;
            cg = wMorn * 178 + wAut * 168 + wWin * 218 + grain + shadowDapple * 0.9;
            cb = wMorn * 98 + wAut * 86 + wWin * 228 + grain * 0.7;
          }

          cellR[i] = clamp(cr, 0, 255);
          cellG[i] = clamp(cg, 0, 255);
          cellB[i] = clamp(cb, 0, 255);
        }
      }

      // === 3. COMPOSITE ZOOMING SCUDERIA FERRARI SF-26 + AERODYNAMIC WAKE & WET REFLECTION ===
      if (carActive) {
        const cxInt = Math.round(carX);
        const wheelSpin = -t * 28;
        const { mat, shade, frontWheel, rearWheel } = car;

        // 3a. Luminous speed-blur slipstream & crimson/gold aero wake trailing behind rear wing
        for (let r = CAR_TOP_ROW + 1; r < CAR_TOP_ROW + CAR_H; r++) {
          for (let trail = 1; trail <= 16; trail++) {
            const tc = cxInt + CAR_W - 2 + trail;
            if (tc < 0 || tc >= COLS || r < 0 || r >= ROWS) continue;
            const fade = Math.pow(1 - trail / 17, 1.7);
            const streamWave = Math.sin(tc * 0.4 - t * 18 + r * 0.7) * 0.5 + 0.5;
            const wgt = fade * streamWave * (r === CAR_TOP_ROW + 3 || r === CAR_TOP_ROW + 10 ? 0.55 : 0.24);
            const ti = r * COLS + tc;
            if (wWin > 0.45) {
              // Frost/snow wake plume in winter
              cellR[ti] = lerp(cellR[ti], 246, wgt * 0.95);
              cellG[ti] = lerp(cellG[ti], 250, wgt * 0.95);
              cellB[ti] = lerp(cellB[ti], 255, wgt * 0.98);
            } else {
              // Warm Rosso + Modena gold speed wake
              cellR[ti] = lerp(cellR[ti], 235, wgt * 0.85);
              cellG[ti] = lerp(cellG[ti], 110, wgt * 0.7);
              cellB[ti] = lerp(cellB[ti], 68, wgt * 0.55);
            }
          }
        }

        // 3b. Moving soft shadow & wet Rosso reflection gliding beneath the car
        for (let sc = 2; sc < CAR_W - 2; sc++) {
          const gc = cxInt + sc;
          if (gc < 0 || gc >= COLS) continue;
          // Ambient occlusion ground contact shadow (row 43)
          const shRow = CAR_TOP_ROW + CAR_H - 1;
          if (shRow < kerbRow) {
            const si = shRow * COLS + gc;
            cellR[si] *= 0.42;
            cellG[si] *= 0.42;
            cellB[si] *= 0.44;
          }
          // Subtle Rosso mirror reflection gliding along rows 44..45
          for (let rr = shRow + 1; rr <= Math.min(kerbRow - 1, shRow + 2); rr++) {
            const ri = rr * COLS + gc;
            const rf = rr === shRow + 1 ? 0.34 : 0.18;
            cellR[ri] = lerp(cellR[ri], 196, rf);
            cellG[ri] = lerp(cellG[ri], 42, rf);
            cellB[ri] = lerp(cellB[ri], 48, rf);
          }
        }

        // 3c. Composite precision supersampled Ferrari SF-26 sprite
        for (let sr = 0; sr < CAR_H; sr++) {
          const gr = CAR_TOP_ROW + sr;
          if (gr < 0 || gr >= ROWS) continue;
          for (let sc = 0; sc < CAR_W; sc++) {
            const gc = cxInt + sc;
            if (gc < 0 || gc >= COLS) continue;
            const si = sr * CAR_W + sc;
            const m = mat[si];
            if (m === 0) continue;

            const sh = shade[si];
            let rCol = 0;
            let gCol = 0;
            let bCol = 0;

            if (m === 1) {
              // Iconic Rosso Maranello bodywork
              rCol = 216;
              gCol = 32;
              bCol = 42;
            } else if (m === 2) {
              // Sunlit lacquer highlight spine
              rCol = 252;
              gCol = 114;
              bCol = 104;
            } else if (m === 3) {
              // Sculpted sidepod shadow
              rCol = 136;
              gCol = 18;
              bCol = 26;
            } else if (m === 4) {
              // Giallo Modena livery stripe & T-cam
              rCol = 246;
              gCol = 198;
              bCol = 74;
            } else if (m === 5) {
              // Matte Carbon floor, wings & Halo
              rCol = 42;
              gCol = 39;
              bCol = 42;
            } else if (m === 6) {
              // Pirelli tire rubber
              rCol = 28;
              gCol = 26;
              bCol = 28;
            } else if (m === 7) {
              // Fast-spinning Pirelli Medium yellow sidewall arcs
              const wh = sc < CAR_W * 0.5 ? frontWheel : rearWheel;
              const ang = Math.atan2((sr - wh.cy) * 1.06, sc - wh.cx) - wheelSpin;
              if (Math.sin(ang * 2) > -0.1) {
                rCol = 246;
                gCol = 200;
                bCol = 72;
              } else {
                rCol = 48;
                gCol = 46;
                bCol = 50;
              }
            } else if (m === 8) {
              rCol = 228;
              gCol = 42;
              bCol = 50;
            } else if (m === 9) {
              // Warm Ivory helmet & #15 flash
              rCol = 248;
              gCol = 242;
              bCol = 230;
            } else if (m === 10) {
              // Glowing FIA ERS Rain LED
              const p = 0.72 + 0.28 * Math.sin(t * 16);
              rCol = 255 * p;
              gCol = 54 * p;
              bCol = 64 * p;
            }

            const gi = gr * COLS + gc;
            cellR[gi] = clamp(rCol * (0.82 + sh * 0.22), 0, 255);
            cellG[gi] = clamp(gCol * (0.82 + sh * 0.22), 0, 255);
            cellB[gi] = clamp(bCol * (0.82 + sh * 0.22), 0, 255);
            cellPriority[gi] = 1;
          }
        }
      }

      // === 4. COMPOSITE FOREGROUND PARK TREE TRUNK & ARCHING CANOPY (Frames the Window Depth!) ===
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const tk = s.trunkMask[i];
          const swayedCol = clamp(Math.round(c + breezeShift * (1 - r / 36)), 0, COLS - 1);
          const cn = s.canopyMask[r * COLS + swayedCol];
          const n = s.foliageNoise[i];

          if (tk > 0.1) {
            // Warm espresso-bark foreground tree trunk framing the right edge of the window
            const bark = 32 + tk * 34 + n * 18;
            cellR[i] = lerp(cellR[i], bark * 1.18, 0.92);
            cellG[i] = lerp(cellG[i], bark * 0.92, 0.92);
            cellB[i] = lerp(cellB[i], bark * 0.74 + wWin * 24, 0.92);
            cellPriority[i] = 1;
          }

          if (cn > 0.15) {
            // Winter drops leaves so delicate bare frosted branches show through!
            const leafDensity = 1 - wWin * 0.72;
            if (n < cn * leafDensity) {
              const sunLit = n > 0.52 ? 1.24 : 0.86;
              const fR = (wMorn * 98 + wAut * 204 + wWin * 186) * sunLit;
              const fG = (wMorn * 134 + wAut * 116 + wWin * 198) * sunLit;
              const fB = (wMorn * 62 + wAut * 42 + wWin * 214) * sunLit;
              const alpha = clamp(cn * 0.92, 0.35, 0.94);
              cellR[i] = lerp(cellR[i], clamp(fR, 0, 255), alpha);
              cellG[i] = lerp(cellG[i], clamp(fG, 0, 255), alpha);
              cellB[i] = lerp(cellB[i], clamp(fB, 0, 255), alpha);
              cellPriority[i] = 1;
            }
          }
        }
      }

      // === 5. COMPOSITE DYNAMIC SPARKS, DRIFTING AUTUMN LEAVES & WINTER SNOWFLAKES ===
      for (let k = 0; k < s.particles.length; k++) {
        const p = s.particles[k];
        const col = Math.round(p.x);
        const row = Math.round(p.y);
        if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
        const idx = row * COLS + col;

        if (p.kind === 'spark') {
          const fade = 1 - p.life / p.maxLife;
          cellR[idx] = Math.min(255, cellR[idx] + 255 * fade);
          cellG[idx] = Math.min(255, cellG[idx] + 214 * fade);
          cellB[idx] = Math.min(255, cellB[idx] + 105 * fade);
          cellPriority[idx] = 1;
        } else if (p.kind === 'leaf' && wAut > 0.15) {
          cellR[idx] = lerp(cellR[idx], 232, wAut * 0.9);
          cellG[idx] = lerp(cellG[idx], 132 + p.tone * 50, wAut * 0.9);
          cellB[idx] = lerp(cellB[idx], 44, wAut * 0.85);
          cellPriority[idx] = 1;
        } else if (p.kind === 'snow' && wWin > 0.15) {
          cellR[idx] = lerp(cellR[idx], 252, wWin * 0.92);
          cellG[idx] = lerp(cellG[idx], 254, wWin * 0.92);
          cellB[idx] = lerp(cellB[idx], 255, wWin * 0.95);
          cellPriority[idx] = 1;
        } else if (p.kind === 'mote' && wMorn > 0.2) {
          const tw = 0.5 + 0.5 * Math.sin(t * 3.5 + k);
          cellR[idx] = Math.min(255, cellR[idx] + 55 * tw * wMorn);
          cellG[idx] = Math.min(255, cellG[idx] + 48 * tw * wMorn);
          cellB[idx] = Math.min(255, cellB[idx] + 28 * tw * wMorn);
        }
      }

      // Compute final luminance
      for (let i = 0; i < CELL_COUNT; i++) {
        cellLuma[i] = (0.299 * cellR[i] + 0.587 * cellG[i] + 0.114 * cellB[i]) / 255;
      }

      // === 6. RENDER LUMINOUS PAINTERLY BACKING + FINE-WOVEN ASCII GLYPHS ===
      ctx.fillStyle = '#201D1B';
      ctx.fillRect(0, 0, canvasW, canvasH);

      const cellW = canvasW / COLS;
      const cellH = canvasH / ROWS;

      // Bright painterly cell fill (warm, luminous daylight — zero dark black-hole contrast!)
      if (glowCtx && glowImg) {
        const gd = glowImg.data;
        for (let i = 0; i < CELL_COUNT; i++) {
          const p = i * 4;
          gd[p] = clamp(cellR[i] * 0.82, 0, 255);
          gd[p + 1] = clamp(cellG[i] * 0.82, 0, 255);
          gd[p + 2] = clamp(cellB[i] * 0.82, 0, 255);
          gd[p + 3] = 255;
        }
        glowCtx.putImageData(glowImg, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(glowCanvas, 0, 0, canvasW, canvasH);
      }

      // Draw crisp tactile ASCII glyphs mapped cleanly across every cell
      const fontSize = Math.max(5.8, Math.min(8.2, cellW * 1.12));
      ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < ROWS; r++) {
        const py = (r + 0.5) * cellH;
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const lum = cellLuma[i];
          const pri = cellPriority[i];

          // Use richer dense glyphs on car, foliage, and highlights; airy delicate dots on bright sky
          const glyphIdx = pri
            ? clamp(Math.floor(lum * (GLYPHS.length - 1)), 2, GLYPHS.length - 1)
            : clamp(Math.floor(lum * 6.5), 1, 7);
          const ch = GLYPHS[glyphIdx];

          // Subtle tonal contrast so each glyph weaves crisply over the sunlit cell backing
          const boost = pri ? 1.24 : lum > 0.72 ? 1.12 : 1.18;
          ctx.fillStyle = getColor(cellR[i] * boost, cellG[i] * boost, cellB[i] * boost);
          ctx.fillText(ch, (c + 0.5) * cellW, py);
        }
      }

      // Throttled HUD & synced Python code section update
      if (now - lastHud > 150) {
        lastHud = now;
        const showFlybyCode = carActive || s.elapsed < s.flybyHighlightUntil;
        setCodeSection(showFlybyCode ? 'flyby' : seasonLabel);
        setHud({
          t: t.toFixed(2),
          season: seasonLabel,
          speed: carActive ? carSpeedKmh : 0,
          passCount: s.passCount,
          activePass: carActive,
        });
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const codeTranslateY = -SECTION_SCROLL_INDEX[codeSection] * 20;

  return (
    <div className="w-full max-w-[600px] lg:ml-auto select-none">
      {/* === OUTER SCULPTED ARCHITECTURAL MARANELLO OBSERVATION WINDOW === */}
      <div className="rounded-[34px] bg-[#181614] p-[10px] shadow-[0_24px_56px_-22px_rgba(24,22,20,0.34),0_2px_8px_rgba(24,22,20,0.12)] ring-1 ring-ink/10">
        {/* === RECESSED 3D TRAVERTINE WINDOW WALL REVEAL (Wanderline architectural depth!) === */}
        <div className="rounded-t-[24px] rounded-b-[14px] bg-gradient-to-bl from-[#DDD4C5] via-[#EAE2D4] to-[#CFC5B4] pt-[7px] pr-[11px] pl-[4px] pb-[4px] shadow-[inset_0_2px_6px_rgba(24,22,20,0.22)]">
          {/* === ACTUAL GLASS WINDOW APERTURE === */}
          <div
            ref={glassRef}
            onClick={triggerFlyby}
            title="Click window to trigger another Ferrari SF-26 flyby"
            className="relative w-full h-[295px] sm:h-[340px] lg:h-[360px] rounded-t-[19px] rounded-b-[11px] overflow-hidden cursor-pointer shadow-[inset_0_6px_18px_rgba(24,22,20,0.28)]"
          >
            {/* Live Sunlit Fine-Grain ASCII Monza Canvas */}
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Subtle Top Pit-Window Sun-Shade Bar & Rosso Pull-Tab (Wanderline nod!) */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(24,22,20,0.52) 0%, rgba(24,22,20,0.18) 65%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[32px] flex items-start justify-between px-4 pt-2"
            >
              <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#FAF7F2]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                MONZA · WINDOW 15
              </span>
              {/* Minimalist Centered Rosso Window-Shade Pull Tab */}
              <span className="w-8 h-[5px] rounded-full bg-rosso shadow-[0_1px_4px_rgba(0,0,0,0.45)] mt-0.5" />
              <span className="font-mono text-[10px] tracking-[0.04em] text-[#FAF7F2]/95 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                t {hud.t}s
              </span>
            </div>

            {/* Whisper-Subtle Diagonal Architectural Glass Reflection Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(118deg, rgba(255,252,245,0.14) 0%, rgba(255,252,245,0.03) 26%, transparent 40%, rgba(255,252,245,0.05) 56%, transparent 66%)',
              }}
            />

            {/* Soft Bottom Sill Vignette + Crisp Monospace Window Telemetry */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(to top, rgba(20,18,16,0.82) 0%, rgba(20,18,16,0.42) 58%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 inset-x-4 flex items-end justify-between font-mono text-[10px] leading-[1.4] text-[#F5F1EA]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
            >
              <div>
                <div className="text-[#F5F1EA]/80">@diya.narula · no.15</div>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="text-[#E6BD56] font-medium">{hud.season}</span>
                  <span>
                    {hud.activePass ? `sf-26 · ${hud.speed} km/h` : `lap #0${hud.passCount} · track clear`}
                  </span>
                </div>
              </div>
              <span className="hidden sm:inline text-[9.5px] uppercase tracking-[0.12em] text-[#F5F1EA]/85">
                click for pass ↗
              </span>
            </div>
          </div>
        </div>

        {/* === INLAID WINDOW-SILL DIVIDER & SEASON CONTROLS === */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 pt-2.5 pb-2 font-mono text-[10px] border-b border-white/10">
          <span className="text-[#F2EDE4]/90">sf26_monza.py</span>

          <div className="flex items-center gap-3">
            {(
              [
                ['auto', 'cycle'],
                ['morning', 'morning'],
                ['autumn', 'autumn'],
                ['winter', 'winter'],
              ] as [SeasonSelection, string][]
            ).map(([id, label]) => {
              const active = seasonSelection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSeasonSelection(id)}
                  className={`transition-colors cursor-pointer ${
                    active
                      ? 'text-[#E6BD56] font-medium underline underline-offset-4 decoration-rosso'
                      : 'text-[#A89F95]/75 hover:text-[#F2EDE4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[#A89F95]/85">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/90" />
            <span>running · 30 fps</span>
          </div>
        </div>

        {/* === INLAID WINDOW-SILL LIVE-SYNCED PYTHON CONSOLE (5 Crisp Lines) === */}
        <div
          aria-label="Synchronized Python code for sf26_monza.py"
          className="px-3.5 pt-2 pb-2.5 font-mono text-[10.5px] leading-[20px] rounded-b-[24px]"
        >
          <div className="relative h-[100px] overflow-hidden">
            <div
              className="transition-transform duration-700 ease-out"
              style={{ transform: `translateY(${codeTranslateY}px)` }}
            >
              {PYTHON_LINES.map((line) => {
                const isCurrent = line.section === codeSection;
                return (
                  <div
                    key={line.num}
                    className={`flex items-baseline gap-3 h-[20px] whitespace-pre transition-opacity duration-500 ${
                      isCurrent ? 'opacity-95' : 'opacity-35'
                    }`}
                  >
                    <span className="w-6 text-right text-[#665F59] select-none shrink-0 tabular-nums">
                      {line.num}
                    </span>
                    <span
                      className={`truncate ${
                        line.kind === 'comment'
                          ? 'text-[#7DA482]'
                          : line.kind === 'def'
                          ? 'text-[#E6BD56] font-medium'
                          : 'text-[#E3DDD5]'
                      }`}
                    >
                      {line.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
