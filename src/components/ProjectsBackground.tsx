import React, { useEffect, useRef } from "react";

interface CodeSymbol {
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  maxOpacity: number;
  fadeDirection: "in" | "out";
  swaySpeed: number;
  swayAmount: number;
  swayOffset: number;
}

const symbols = ["{}", "</>", "[]", "=>", "const", "import", "&&", "||", "1", "0", "let", "fn"];
const colors = ["#03E5FB", "#E70149"]; // Cyan and Pink

const ProjectsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let particles: CodeSymbol[] = [];

    const createParticle = (initY = false): CodeSymbol => {
      const fontSize = Math.floor(Math.random() * 12) + 12; // 12px to 24px
      const maxOpacity = Math.random() * 0.12 + 0.08; // clearly visible (8% to 20% opacity)
      
      return {
        x: Math.random() * width,
        y: initY ? Math.random() * height : height + 30, // either anywhere (on init) or at the bottom
        text: symbols[Math.floor(Math.random() * symbols.length)],
        fontSize,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: -(Math.random() * 0.4 + 0.2), // slowly float upwards
        speedX: (Math.random() - 0.5) * 0.1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.008, // slow rotation
        opacity: initY ? Math.random() * maxOpacity : 0, // fade in from 0 if new
        maxOpacity,
        fadeDirection: "in",
        swaySpeed: Math.random() * 0.001 + 0.0005,
        swayAmount: Math.random() * 0.3 + 0.1,
        swayOffset: Math.random() * Math.PI * 2,
      };
    };

    const generateParticles = () => {
      const list: CodeSymbol[] = [];
      // Quantidade equilibrada de símbolos na tela
      const count = Math.min(25, Math.max(10, Math.floor((width * height) / 45000)));

      for (let i = 0; i < count; i++) {
        list.push(createParticle(true));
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
    const startTime = Date.now();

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

      const animTime = Date.now() - startTime;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 1. Move upwards
        p.y += p.speedY;

        // 2. Sway horizontally
        const sway = Math.sin(animTime * p.swaySpeed + p.swayOffset) * p.swayAmount;
        p.x += p.speedX + sway;

        // 3. Rotate
        p.rotation += p.rotationSpeed;

        // 4. Fade in or out
        if (p.fadeDirection === "in") {
          p.opacity += 0.002;
          if (p.opacity >= p.maxOpacity) {
            p.opacity = p.maxOpacity;
            p.fadeDirection = "out"; // start preparing to fade out near the top
          }
        } else {
          // If close to the top, fade out faster, otherwise normal life cycle
          if (p.y < 100) {
            p.opacity -= 0.005;
          }
        }

        // 5. Wrap around / Reset when off-screen or faded completely
        if (p.y + p.fontSize < -20 || p.opacity <= 0 || p.x + 50 < 0 || p.x - 50 > width) {
          particles[i] = createParticle(false);
          continue;
        }

        // Draw symbol with neon glow
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.font = `bold ${p.fontSize}px "Courier New", Courier, monospace`;
        ctx.fillStyle = hexToRgbA(p.color, p.opacity);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Neon Glow effect
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.fillText(p.text, 0, 0);
        ctx.restore();
      }

      ctx.restore();
    };

    // Helper to convert hex to RGBA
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
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      style={{ willChange: "transform" }}
    />
  );
};

export default ProjectsBackground;
