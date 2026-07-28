import React, { useEffect, useRef } from "react";

interface AuroraBlob {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
  rangeX: number;
  rangeY: number;
  radius: number;
  color: string;
}

const colors = [
  "#0AFF0E", // Electric Green
  "#23D48E", // Mint Green
];

const ExperienceBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;

    // Downscale internal dimensions for smooth blending and performance
    let renderWidth = Math.floor(width / 6);
    let renderHeight = Math.floor(height / 6);

    let blobs: AuroraBlob[] = [];
    const startTime = Date.now();

    const generateBlobs = () => {
      const list: AuroraBlob[] = [];
      const isMobileView = width < 768;

      // On mobile: fewer blobs but much larger — ensures uniform color coverage
      // On desktop: more blobs distributed naturally
      const numBlobs = isMobileView
        ? 2
        : Math.max(4, Math.floor(height / 300));

      for (let i = 0; i < numBlobs; i++) {
        const color = colors[i % 2];
        const anchorY = ((i + 0.5) / numBlobs) * renderHeight;

        // On mobile: center the blobs horizontally to fill the full width uniformly
        const anchorX = isMobileView
          ? renderWidth * 0.5
          : renderWidth * (0.25 + 0.5 * ((i * 0.7) % 1));

        // On mobile: make radius much larger (covers the full width) for uniform coverage
        const baseRadius = isMobileView
          ? Math.max(renderWidth * 2.0, (renderHeight / numBlobs) * 2.5)
          : Math.max(renderWidth * 0.9, (renderHeight / numBlobs) * 1.5);

        list.push({
          anchorX,
          anchorY,
          x: anchorX,
          y: anchorY,
          speedX: 0.08 + Math.random() * 0.06,
          speedY: 0.08 + Math.random() * 0.06,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          // On mobile: minimal horizontal drift so blobs stay centered and uniform
          rangeX: isMobileView ? renderWidth * 0.05 : renderWidth * 0.22,
          rangeY: (renderHeight / numBlobs) * (isMobileView ? 0.2 : 0.35),
          radius: (0.95 + Math.random() * 0.1) * baseRadius,
          color,
        });
      }
      blobs = list;
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.clientWidth;
        height = parent.clientHeight;
        renderWidth = Math.floor(width / 6);
        renderHeight = Math.floor(height / 6);

        canvas.width = renderWidth;
        canvas.height = renderHeight;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        generateBlobs();
      }
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    let animationFrameId: number;

    // FPS throttle: 60fps desktop, 30fps mobile
    const isMobile = width < 768;
    const fpsInterval = isMobile ? 1000 / 30 : 1000 / 60;
    let lastFrameTime = 0;

    const animate = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = timestamp - lastFrameTime;
      if (elapsed < fpsInterval) return;
      lastFrameTime = timestamp - (elapsed % fpsInterval);

      if (!isVisibleRef.current) return;

      ctx.clearRect(0, 0, renderWidth, renderHeight);
      ctx.globalCompositeOperation = "screen";

      const time = (Date.now() - startTime) * 0.001;

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];

        b.x = b.anchorX + Math.sin(time * b.speedX + b.phaseX) * b.rangeX;
        b.y = b.anchorY + Math.cos(time * b.speedY + b.phaseY) * b.rangeY;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);

        // Soft opacity levels for uniform, premium ambience
        grad.addColorStop(0, hexToRgbA(b.color, 0.13));
        grad.addColorStop(0.5, hexToRgbA(b.color, 0.05));
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    function hexToRgbA(hex: string, alpha: number): string {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    animate(0);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80 blur-[20px]"
      style={{ mixBlendMode: "normal" }}
    />
  );
};

export default ExperienceBackground;
