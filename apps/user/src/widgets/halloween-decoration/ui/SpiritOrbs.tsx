import styled from "@emotion/styled";
import { useEffect, useRef } from "react";

interface Orb {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
  phase: number;
  flicker: number;
  color: string;
}

const COLORS = ["255, 140, 40", "176, 120, 255", "150, 230, 110", "255, 210, 90"] as const;
const MAX_ORBS = 60;
const AREA_PER_ORB = 26000;

const createOrb = (width: number, height: number, anywhere: boolean): Orb => ({
  x: Math.random() * width,
  y: anywhere ? Math.random() * height : height + 20,
  radius: 1.4 + Math.random() * 2.6,
  speed: 0.15 + Math.random() * 0.35,
  sway: 10 + Math.random() * 30,
  phase: Math.random() * Math.PI * 2,
  flicker: Math.random() * Math.PI * 2,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
});

/** 할로윈 밤하늘에 반딧불 같은 도깨비불이 천천히 떠오른다. 클릭은 아래로 통과한다. */
export default function SpiritOrbs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let orbs: Orb[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;

    const render = () => {
      context.clearRect(0, 0, width, height);
      orbs.forEach((orb) => {
        const x = orb.x + Math.sin(orb.phase) * orb.sway;
        const alpha = 0.45 + Math.sin(orb.flicker) * 0.35;
        const glow = context.createRadialGradient(x, orb.y, 0, x, orb.y, orb.radius * 5);
        glow.addColorStop(0, `rgba(${orb.color}, ${alpha})`);
        glow.addColorStop(0.25, `rgba(${orb.color}, ${alpha * 0.55})`);
        glow.addColorStop(1, `rgba(${orb.color}, 0)`);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, orb.y, orb.radius * 5, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = `rgba(255, 250, 230, ${Math.min(1, alpha + 0.3)})`;
        context.beginPath();
        context.arc(x, orb.y, orb.radius * 0.6, 0, Math.PI * 2);
        context.fill();
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(MAX_ORBS, Math.round((width * height) / AREA_PER_ORB));
      orbs = Array.from({ length: count }, () => createOrb(width, height, true));
      render();
    };

    const tick = (time: number) => {
      const step = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1;
      lastTime = time;
      orbs.forEach((orb, index) => {
        orb.y -= orb.speed * step;
        orb.phase += 0.008 * step;
        orb.flicker += 0.05 * step;
        if (orb.y < -30) orbs[index] = createOrb(width, height, false);
      });
      render();
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frameId);
      lastTime = 0;
      if (!reducedMotion.matches) frameId = window.requestAnimationFrame(tick);
      else render();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", start);

    return () => {
      window.cancelAnimationFrame(frameId);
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
