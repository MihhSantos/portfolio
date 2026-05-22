import React, { useEffect, useRef } from "react";

// --- 3D Simplex Noise Implementation (Dependency-free, High performance) ---
class SimplexNoise3D {
  private perm: Uint8Array;
  private permMod12: Uint8Array;
  
  private grads = [
    [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
    [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1],
    [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]
  ];

  constructor() {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
      p[i] = Math.floor(Math.random() * 256);
    }
    this.perm = new Uint8Array(512);
    this.permMod12 = new Uint8Array(512);
    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255];
      this.permMod12[i] = this.perm[i] % 12;
    }
  }

  public noise(x: number, y: number, z: number): number {
    const F3 = 1.0 / 3.0;
    const G3 = 1.0 / 6.0;

    const s = (x + y + z) * F3;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const k = Math.floor(z + s);

    const t = (i + j + k) * G3;
    const X0 = i - t;
    const Y0 = j - t;
    const Z0 = k - t;

    const x0 = x - X0;
    const y0 = y - Y0;
    const z0 = z - Z0;

    let i1, j1, k1;
    let i2, j2, k2;

    if (x0 >= y0) {
      if (y0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
      } else if (x0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1;
      } else {
        i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1;
      }
    } else {
      if (y0 < z0) {
        i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1;
      } else if (x0 < z0) {
        i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1;
      } else {
        i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
      }
    }

    const x1 = x0 - i1 + G3;
    const y1 = y0 - j1 + G3;
    const z1 = z0 - k1 + G3;

    const x2 = x0 - i2 + 2.0 * G3;
    const y2 = y0 - j2 + 2.0 * G3;
    const z2 = z0 - k2 + 2.0 * G3;

    const x3 = x0 - 1.0 + 3.0 * G3;
    const y3 = y0 - 1.0 + 3.0 * G3;
    const z3 = z0 - 1.0 + 3.0 * G3;

    const ii = i & 255;
    const jj = j & 255;
    const kk = k & 255;

    const gi0 = this.permMod12[ii + this.perm[jj + this.perm[kk]]];
    const gi1 = this.permMod12[ii + i1 + this.perm[jj + j1 + this.perm[kk + k1]]];
    const gi2 = this.permMod12[ii + i2 + this.perm[jj + j2 + this.perm[kk + k2]]];
    const gi3 = this.permMod12[ii + 1 + this.perm[jj + 1 + this.perm[kk + 1]]];

    const t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    const n0 = t0 < 0 ? 0.0 : Math.pow(t0, 4.0) * (x0 * this.grads[gi0][0] + y0 * this.grads[gi0][1] + z0 * this.grads[gi0][2]);

    const t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    const n1 = t1 < 0 ? 0.0 : Math.pow(t1, 4.0) * (x1 * this.grads[gi1][0] + y1 * this.grads[gi1][1] + z1 * this.grads[gi1][2]);

    const t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    const n2 = t2 < 0 ? 0.0 : Math.pow(t2, 4.0) * (x2 * this.grads[gi2][0] + y2 * this.grads[gi2][1] + z2 * this.grads[gi2][2]);

    const t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    const n3 = t3 < 0 ? 0.0 : Math.pow(t3, 4.0) * (x3 * this.grads[gi3][0] + y3 * this.grads[gi3][1] + z3 * this.grads[gi3][2]);

    return 32.0 * (n0 + n1 + n2 + n3);
  }
}

interface Particle {
  refX: number;
  refY: number;
  drawX: number;
  drawY: number;
  drawScale: number;
}

interface AntigravityParticlesProps {
  theme?: "dark" | "light";
  color1?: string;
  color2?: string;
  color3?: string;
  density?: number;
  particlesScale?: number;
  ringDisplacement?: number;
  ringRadiusBase?: number;
  interactive?: boolean;
}

const AntigravityParticles: React.FC<AntigravityParticlesProps> = ({
  theme = "dark",
  color1 = "#7189ff",
  color2 = "#3074f9",
  color3 = "#000000",
  density = 220,
  particlesScale = 0.75,
  ringDisplacement = 0.23,
  ringRadiusBase = 0.22,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isVisibleRef = useRef<boolean>(true);
  const pointerRef = useRef<{ x: number; y: number; isOver: boolean }>({
    x: 0,
    y: 0,
    isOver: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const noiseGen = new SimplexNoise3D();

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let aspect = width / height || 1;
    let particles: Particle[] = [];

    // --- OPTIMIZED: Fast uniform grid-based particle generation (O(n), not O(n²)) ---
    // Instead of Poisson-disk (5000 outer iterations × n inner checks), we use a
    // jittered grid: divide space into cells, place one particle per cell with random offset.
    // This is O(n), runs in <1ms, and produces visually equivalent distribution.
    const generateParticles = () => {
      const list: Particle[] = [];
      const targetCount = Math.floor(density * 1.5);

      // Grid cell size based on target count and coordinate space [-1.2, 1.2]²
      const xRange = 2.4;
      const yRange = 2.4 / aspect;
      const area = xRange * yRange;
      const cellSize = Math.sqrt(area / targetCount);

      const cols = Math.ceil(xRange / cellSize);
      const rows = Math.ceil(yRange / cellSize);

      for (let row = 0; row < rows && list.length < targetCount; row++) {
        for (let col = 0; col < cols && list.length < targetCount; col++) {
          // Jitter: random offset within the cell for organic distribution
          const rx = -1.2 + (col + Math.random()) * cellSize;
          const ry = (-1.2 / aspect) + (row + Math.random()) * cellSize;

          // Clamp to valid range
          if (rx < -1.2 || rx > 1.2 || ry < -1.2 / aspect || ry > 1.2 / aspect) continue;

          list.push({
            refX: rx,
            refY: ry,
            drawX: rx,
            drawY: ry,
            drawScale: 0,
          });
        }
      }

      particles = list;
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.clientWidth;
        height = parent.clientHeight;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        aspect = width / height || 1;
        generateParticles();
      }
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Dynamic variables
    const ringPos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const startTime = Date.now();

    // Event listeners
    const parent = canvas.parentElement;

    const handlePointerMove = (e: PointerEvent) => {
      if (!parent || !interactive) return;
      const rect = parent.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointerRef.current.x = (px / rect.width) * 2 - 1;
      pointerRef.current.y = ((py / rect.height) * 2 - 1) / aspect;
      pointerRef.current.isOver = true;
    };

    const handlePointerEnter = (e: PointerEvent) => {
      handlePointerMove(e);
      pointerRef.current.isOver = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.isOver = false;
    };

    if (parent) {
      parent.addEventListener("pointermove", handlePointerMove, { passive: true });
      parent.addEventListener("pointerenter", handlePointerEnter, { passive: true });
      parent.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    let animationFrameId: number;

    // --- FPS THROTTLE: Cap at 60fps desktop / 30fps mobile ---
    const isMobile = width < 768;
    const fpsInterval = isMobile ? 1000 / 30 : 1000 / 60;
    let lastFrameTime = 0;

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const drawCapsule = (
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      w: number,
      h: number,
      angle: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(cx, cy);
      c.rotate(angle);
      c.beginPath();
      const r = h / 2;
      c.roundRect(-w / 2, -h / 2, w, h, [r]);
      c.fillStyle = color;
      c.globalAlpha = alpha;
      c.fill();
      c.restore();
    };

    const animate = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(animate);

      // FPS throttle
      const elapsed = timestamp - lastFrameTime;
      if (elapsed < fpsInterval) return;
      lastFrameTime = timestamp - (elapsed % fpsInterval);

      if (!isVisibleRef.current) return;

      const time = (Date.now() - startTime) * 0.001;

      const driftX = Math.sin(time * 0.5) * 0.18 + Math.cos(time * 0.23) * 0.07;
      const driftY = (Math.cos(time * 0.41) * 0.12 + Math.sin(time * 0.19) * 0.05) / aspect;

      const isIntersecting = pointerRef.current.isOver;
      if (isIntersecting) {
        cursorPos.x = pointerRef.current.x * 0.8 + driftX * 0.35;
        cursorPos.y = pointerRef.current.y * 0.8 + driftY * 0.35;
        ringPos.x += (cursorPos.x - ringPos.x) * 0.045;
        ringPos.y += (cursorPos.y - ringPos.y) * 0.045;
      } else {
        cursorPos.x = driftX * 0.8;
        cursorPos.y = driftY * 0.8;
        ringPos.x += (cursorPos.x - ringPos.x) * 0.025;
        ringPos.y += (cursorPos.y - ringPos.y) * 0.025;
      }

      const ringRadius = ringRadiusBase + Math.sin(time * 1.2) * 0.022 + Math.cos(time * 3.4) * 0.012;
      const ringWidth = 0.09;
      const ringWidth2 = 0.04;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dist = Math.hypot(p.refX - ringPos.x, p.refY - ringPos.y);

        const noise0 = noiseGen.noise(p.refX * 0.2, p.refY * 0.2, time * 0.5);
        const dist1 = Math.hypot((p.refX + noise0 * 0.005) - ringPos.x, (p.refY + noise0 * 0.005) - ringPos.y);

        const tVal = smoothstep(ringRadius - (ringWidth * 2.0), ringRadius, dist) - smoothstep(ringRadius, ringRadius + ringWidth, dist1);
        const t2Val = smoothstep(ringRadius - (ringWidth2 * 2.0), ringRadius, dist) - smoothstep(ringRadius, ringRadius + ringWidth2, dist1);
        const t3Val = smoothstep(ringRadius + ringWidth2, ringRadius, dist);

        let scale = Math.pow(tVal, 2.0) + Math.pow(t2Val, 3.0) * 3.0 + t3Val * 0.4;
        scale += noiseGen.noise(p.refX * 30.0, p.refY * 30.0, time * 0.5) * t3Val * 0.5;

        const nS = noiseGen.noise(p.refX * 2.0, p.refY * 2.0, time * 0.5);
        scale += Math.pow((nS + 1.5) * 0.5, 2.0) * 0.6;

        p.drawScale += (scale - p.drawScale) * 0.15;

        if (p.drawScale < 0.11) continue;

        const noise1 = noiseGen.noise(p.refX * 4.0, p.refY * 4.0, time * 0.35);
        const noise2 = noiseGen.noise(p.refX * 4.0 + 100.0, p.refY * 4.0 + 100.0, time * 0.35);
        const noise3 = noiseGen.noise(p.refX * 20.0, p.refY * 20.0, time * 0.5);
        const noise4 = noiseGen.noise(p.refX * 20.0 + 100.0, p.refY * 20.0 + 100.0, time * 0.5);

        let dispX = noise1 * 0.03 + noise3 * 0.005;
        let dispY = noise2 * 0.03 + noise4 * 0.005;

        const clampDist = Math.max(0, Math.min(1, dist));
        dispX += Math.sin(p.refX * 20.0 + time * 4.0) * 0.016 * clampDist;
        dispY += Math.cos(p.refY * 20.0 + time * 3.0) * 0.016 * clampDist;

        const pullStrength = Math.pow(t2Val, 0.75) * ringDisplacement;
        const targetX = p.refX + dispX - (ringPos.x - (p.refX + dispX)) * pullStrength;
        const targetY = p.refY + dispY - (ringPos.y - (p.refY + dispY)) * pullStrength;

        p.drawX += (targetX - p.drawX) * 0.14;
        p.drawY += (targetY - p.drawY) * 0.14;

        const px = (p.drawX * 0.5 + 0.5) * width;
        const py = (p.drawY * aspect * 0.5 + 0.5) * height;

        const angle = Math.atan2(p.drawY - ringPos.y, p.drawX - ringPos.x);
        const noiseAngle = noiseGen.noise(p.drawX * 10.0, p.drawY * 10.0, time * 0.85);
        const rotation = angle + Math.PI / 2 + noiseAngle * 0.5;

        const noiseColor = noiseGen.noise(p.drawX * 2.0, p.drawY * 2.0, time * 0.5);
        const normNoiseColor = (noiseColor + 1.0) * 0.5;
        const progress = smoothstep(0, 0.75, Math.pow(normNoiseColor, 2.0));

        let col = color1;
        const hVal = 0.8;
        if (progress < hVal) {
          col = blendColors(color1, color2, progress / hVal);
        } else {
          col = blendColors(color2, color3, (progress - hVal) / (1.0 - hVal));
        }

        const fadeScaleAlpha = smoothstep(0.1, 0.22, p.drawScale);
        const blackFade = 1.0 - progress * 0.6;
        const alpha = Math.min(1.0, Math.max(0, fadeScaleAlpha * blackFade * 0.85));

        const pillWidth = 11.5 * p.drawScale * particlesScale;
        const pillHeight = 4.2 * p.drawScale * particlesScale;

        drawCapsule(ctx, px, py, pillWidth, pillHeight, rotation, col, alpha);
      }

      ctx.restore();
    };

    const blendColors = (c1: string, c2: string, factor: number) => {
      const hex = (h: string) => {
        const clean = h.replace("#", "");
        const num = parseInt(clean, 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
      };
      try {
        const rgb1 = hex(c1);
        const rgb2 = hex(c2);
        const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * factor);
        const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * factor);
        const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * factor);
        return `rgb(${r}, ${g}, ${b})`;
      } catch {
        return c1;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      resizeObserver.disconnect();
      if (parent) {
        parent.removeEventListener("pointermove", handlePointerMove);
        parent.removeEventListener("pointerenter", handlePointerEnter);
        parent.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [theme, color1, color2, color3, density, particlesScale, ringDisplacement, ringRadiusBase, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      style={{ mixBlendMode: "screen", willChange: "transform" }}
    />
  );
};

export default AntigravityParticles;
