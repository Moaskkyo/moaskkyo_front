import styled from "@emotion/styled";
import { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  wobble: number;
  phase: number;
}

const MAX_BUBBLES = 40;
const AREA_PER_BUBBLE = 32000;

const createBubble = (width: number, height: number, anywhere: boolean): Bubble => ({
  x: Math.random() * width,
  y: anywhere ? Math.random() * height : height + 20,
  radius: 2 + Math.random() * 7,
  speed: 0.3 + Math.random() * 0.6,
  wobble: 6 + Math.random() * 16,
  phase: Math.random() * Math.PI * 2,
});

/** 바닥에서 동그란 물방울이 하늘거리며 떠오른다. 클릭은 아래로 통과한다. */
export default function Bubbles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let bubbles: Bubble[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;

    const render = () => {
      context.clearRect(0, 0, width, height);
      bubbles.forEach((bubble) => {
        const x = bubble.x + Math.sin(bubble.phase) * bubble.wobble;
        const { y, radius } = bubble;
        const fill = context.createRadialGradient(x - radius * 0.3, y - radius * 0.3, 0, x, y, radius);
        fill.addColorStop(0, "rgba(255, 255, 255, 0.5)");
        fill.addColorStop(0.7, "rgba(200, 240, 250, 0.12)");
        fill.addColorStop(1, "rgba(120, 200, 225, 0.3)");
        context.fillStyle = fill;
        context.strokeStyle = "rgba(255, 255, 255, 0.85)";
        context.lineWidth = 1.2;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.fillStyle = "rgba(255, 255, 255, 0.95)";
        context.beginPath();
        context.arc(x - radius * 0.35, y - radius * 0.35, Math.max(0.8, radius * 0.22), 0, Math.PI * 2);
        context.fill();
      });
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(MAX_BUBBLES, Math.round((width * height) / AREA_PER_BUBBLE));
      bubbles = Array.from({ length: count }, () => createBubble(width, height, true));
      render();
    };

    const tick = (time: number) => {
      const dt = lastTime ? Math.min(3, (time - lastTime) / 16.67) : 1;
      lastTime = time;
      bubbles.forEach((bubble, index) => {
        bubble.y -= bubble.speed * dt;
        bubble.phase += 0.03 * dt;
        if (bubble.y < -20) bubbles[index] = createBubble(width, height, false);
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
