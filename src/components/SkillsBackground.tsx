import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: "dot" | "cross";
  angle: number;
  angularSpeed: number;
  color: string;
}

interface SkillsBackgroundProps {
  colorNodes?: string;
  colorLines?: string;
  maxOpacityNodes?: number;
  maxOpacityLines?: number;
  density?: number;
}

const SkillsBackground: React.FC<SkillsBackgroundProps> = ({
  colorNodes = "#03E5FB",
  colorLines = "#E70149",
  maxOpacityNodes = 0.35,
  maxOpacityLines = 0.20,
  density = 130,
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

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let particles: Particle[] = [];

    const generateParticles = () => {
      const list: Particle[] = [];
      // Calculate responsive count: higher density with dynamic divisor for richer visuals
      const count = Math.min(density, Math.max(35, Math.floor((width * height) / 8500)));

      for (let i = 0; i < count; i++) {
        const type = Math.random() > 0.45 ? "dot" : "cross";
        // Mix nodes between cyan and pink to introduce beautiful pink tones in background
        const color = Math.random() > 0.45 ? colorNodes : colorLines;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: type === "dot" ? Math.random() * 2.5 + 2 : Math.random() * 3.5 + 4.5,
          type,
          angle: Math.random() * Math.PI * 2,
          angularSpeed: (Math.random() - 0.5) * 0.015,
          color,
        });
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

    const parent = canvas.parentElement;

    const handlePointerMove = (e: PointerEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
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

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      const isHovered = pointerRef.current.isOver;
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      // 1. Update particle physics & draw nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Ambient movement
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.angularSpeed;

        // Wrap boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Cursor attraction magnetism
        if (isHovered) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          const activeRadius = 160;

          if (dist < activeRadius) {
            const force = (activeRadius - dist) / activeRadius;
            const pullFactor = 0.09 * force;
            p.x += (dx / dist) * pullFactor;
            p.y += (dy / dist) * pullFactor;
          }
        }

        // Draw particle node
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1;

        if (p.type === "dot") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.globalAlpha = maxOpacityNodes;
          ctx.fill();
        } else {
          // Draw technical cross '+'
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = maxOpacityNodes * 0.75;
          ctx.beginPath();
          // Horizontal line
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          // Vertical line
          ctx.moveTo(0, -p.size);
          ctx.lineTo(0, p.size);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 2. Constellation lines between nearby nodes
      ctx.lineWidth = 1.1;
      const connectionDist = 125;

      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];

          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const dist2 = dx * dx + dy * dy;

          if (dist2 < connectionDist * connectionDist) {
            const dist = Math.sqrt(dist2);
            const alpha = (1 - dist / connectionDist) * maxOpacityLines;
            ctx.globalAlpha = alpha;

            // Premium gradient line connecting pink and cyan nodes
            const gradient = ctx.createLinearGradient(pi.x, pi.y, pj.x, pj.y);
            gradient.addColorStop(0, pi.color);
            gradient.addColorStop(1, pj.color);
            ctx.strokeStyle = gradient;

            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.stroke();
          }
        }

        // Draw dynamic connection from mouse to nearby nodes
        if (isHovered) {
          const dx = mx - pi.x;
          const dy = my - pi.y;
          const dist = Math.hypot(dx, dy);
          const mouseConnectionDist = 150;

          if (dist < mouseConnectionDist) {
            const alpha = (1 - dist / mouseConnectionDist) * maxOpacityLines * 1.6;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.25;

            // Glowing gradient from cursor (white) to particle color
            const gradient = ctx.createLinearGradient(mx, my, pi.x, pi.y);
            gradient.addColorStop(0, "#ffffff");
            gradient.addColorStop(1, pi.color);
            ctx.strokeStyle = gradient;

            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(pi.x, pi.y);
            ctx.stroke();
          }
        }
      }

      ctx.restore();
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

    animationFrameId = requestAnimationFrame(animate as FrameRequestCallback);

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
  }, [colorNodes, colorLines, maxOpacityNodes, maxOpacityLines, density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: "screen", willChange: "transform" }}
    />
  );
};

export default SkillsBackground;
