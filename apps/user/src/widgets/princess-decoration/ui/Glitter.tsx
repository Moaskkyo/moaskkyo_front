import styled from "@emotion/styled";
import { useEffect, useRef } from "react";

type Shape = "star" | "bokeh" | "dot";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  phase: number;
  twinkle: number;
  spin: number;
  spinSpeed: number;
  shape: Shape;
  color: string;
}

const COLORS = ["255, 255, 255", "248, 214, 226", "236, 240, 244"] as const;
const SHAPES: Shape[] = ["star", "star", "bokeh", "dot", "dot"];
const MAX_PARTICLES = 46;
const AREA_PER_PARTICLE = 30000;

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

const createParticle = (width: number, height: number, anywhere: boolean): Particle => ({
  x: Math.random() * width,
  y: anywhere ? Math.random() * height : -20,
  size: 3 + Math.random() * 6,
  speed: 0.1 + Math.random() * 0.22,
  spin: Math.random() * Math.PI * 2,
  spinSpeed: (Math.random() - 0.5) * 0.02,
  sway: 8 + Math.random() * 24,
  phase: Math.random() * Math.PI * 2,
  twinkle: Math.random() * Math.PI * 2,
  shape: pick(SHAPES),
  color: pick(COLORS),
});

/** 은색 별: 빛을 받는 면과 그늘진 면을 번갈아 칠해 입체로 보이게 한다. */
const drawStar = (context: CanvasRenderingContext2D, x: number, y: number, size: number, spin: number, alpha: number) => {
  const inner = size * 0.42;
  const points = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? size : inner;
    const angle = spin - Math.PI / 2 + (index * Math.PI) / 5;
    return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius] as const;
  });
  context.shadowColor = `rgba(255, 255, 255, ${alpha})`;
  context.shadowBlur = 6;
  points.forEach(([px, py], index) => {
    const [nx, ny] = points[(index + 1) % points.length];
    const shade = index % 2 === 0 ? (index < 5 ? 250 : 214) : index < 5 ? 190 : 150;
    context.fillStyle = `rgba(${shade}, ${shade + 4}, ${shade + 10}, ${alpha})`;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(px, py);
    context.lineTo(nx, ny);
    context.closePath();
    context.fill();
  });
};

/** 초점이 흐린 빛망울 */
const drawBokeh = (context: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number) => {
  const radius = size * 3;
  const glow = context.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, `rgba(${color}, ${alpha * 0.5})`);
  glow.addColorStop(0.7, `rgba(${color}, ${alpha * 0.25})`);
  glow.addColorStop(1, `rgba(${color}, 0)`);
  context.shadowBlur = 0;
  context.fillStyle = glow;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
};

/** 은색 별과 빛망울이 안개 속에서 천천히 내려온다. 클릭은 아래로 통과한다. */
export default function Glitter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;

    const render = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        const x = particle.x + Math.sin(particle.phase) * particle.sway;
        const alpha = 0.55 + Math.sin(particle.twinkle) * 0.4;
        if (particle.shape === "star") drawStar(context, x, particle.y, particle.size, particle.spin, alpha);
        else if (particle.shape === "bokeh") drawBokeh(context, x, particle.y, particle.size, particle.color, alpha);
        else {
          context.shadowColor = `rgba(${particle.color}, 0.9)`;
          context.shadowBlur = 4;
          context.fillStyle = `rgba(${particle.color}, ${alpha})`;
          context.beginPath();
          context.arc(x, particle.y, particle.size * 0.22, 0, Math.PI * 2);
          context.fill();
        }
      });
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(MAX_PARTICLES, Math.round((width * height) / AREA_PER_PARTICLE));
      particles = Array.from({ length: count }, () => createParticle(width, height, true));
      render();
    };

    const tick = (time: number) => {
      const dt = lastTime ? Math.min(3, (time - lastTime) / 16.67) : 1;
      lastTime = time;
      particles.forEach((particle, index) => {
        particle.y += particle.speed * dt;
        particle.phase += 0.012 * dt;
        particle.twinkle += 0.04 * dt;
        particle.spin += particle.spinSpeed * dt;
        if (particle.y > height + 20) particles[index] = createParticle(width, height, false);
      });
      render();
      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frameId);
      lastTime = 0;
      if (reducedMotion.matches) render();
      else frameId = requestAnimationFrame(tick);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
}

const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 90;
  pointer-events: none;
`;
