import styled from "@emotion/styled";
import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  rotation: number;
  spin: number;
  opacity: number;
  /** 결정 모양(true) 또는 둥근 눈송이(false) */
  crystal: boolean;
}

const MAX_FLAKES = 170;
/** 이 넓이(px²)마다 눈송이 하나 */
const AREA_PER_FLAKE = 10000;

const createFlake = (width: number, height: number, anywhere: boolean): Flake => {
  const crystal = Math.random() < 0.28;
  const size = crystal ? 4 + Math.random() * 4.5 : 1.2 + Math.random() * 2.6;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -12 - Math.random() * 40,
    size,
    // 큰 눈송이가 가까이 있는 것처럼 조금 더 빨리 내린다.
    speed: 0.35 + size * 0.12 + Math.random() * 0.4,
    sway: 8 + Math.random() * 22,
    swaySpeed: 0.006 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.02,
    opacity: 0.6 + Math.random() * 0.4,
    crystal,
  };
};

const drawCrystal = (context: CanvasRenderingContext2D, size: number) => {
  context.beginPath();
  for (let arm = 0; arm < 6; arm += 1) {
    const angle = (arm * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    context.moveTo(0, 0);
    context.lineTo(cos * size, sin * size);
    // 팔마다 작은 가지 두 개
    const branchAt = size * 0.55;
    const branch = size * 0.32;
    const bx = cos * branchAt;
    const by = sin * branchAt;
    context.moveTo(bx, by);
    context.lineTo(bx + Math.cos(angle + 0.7) * branch, by + Math.sin(angle + 0.7) * branch);
    context.moveTo(bx, by);
    context.lineTo(bx + Math.cos(angle - 0.7) * branch, by + Math.sin(angle - 0.7) * branch);
  }
};

const drawFlake = (context: CanvasRenderingContext2D, flake: Flake, x: number) => {
  context.save();
  context.globalAlpha = flake.opacity;
  context.translate(x, flake.y);

  if (flake.crystal) {
    context.rotate(flake.rotation);
    drawCrystal(context, flake.size);
    context.lineCap = "round";
    // 밝은 바탕에서도 보이도록 옅은 하늘색 테두리를 먼저 그린다.
    context.strokeStyle = "rgba(120, 146, 182, 0.55)";
    context.lineWidth = 2.6;
    context.stroke();
    context.strokeStyle = "#ffffff";
    context.lineWidth = 1.3;
    context.stroke();
  } else {
    context.beginPath();
    context.arc(0, 0, flake.size, 0, Math.PI * 2);
    context.fillStyle = "#ffffff";
    context.fill();
    context.strokeStyle = "rgba(120, 146, 182, 0.5)";
    context.lineWidth = 0.8;
    context.stroke();
  }

  context.restore();
};

/** 화면 전체에 눈이 내린다. 클릭은 아래로 그대로 통과한다. */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;

    const render = () => {
      context.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        drawFlake(context, flake, flake.x + Math.sin(flake.phase) * flake.sway);
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = Array.from({ length: count }, () => createFlake(width, height, true));
      render();
    };

    const tick = (time: number) => {
      // 탭이 잠깐 멈췄다 돌아와도 눈이 한 번에 튀지 않게 간격을 제한한다.
      const step = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1;
      lastTime = time;

      flakes.forEach((flake, index) => {
        flake.y += flake.speed * step;
        flake.phase += flake.swaySpeed * step;
        flake.rotation += flake.spin * step;
        if (flake.y - flake.size > height) {
          flakes[index] = createFlake(width, height, false);
        }
      });
      render();
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frameId);
      lastTime = 0;
      // 움직임 줄이기 설정이면 멈춘 눈만 보여 준다.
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
