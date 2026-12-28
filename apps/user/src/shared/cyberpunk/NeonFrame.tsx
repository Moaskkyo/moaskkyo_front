import type { ReactNode, SVGProps } from "react";
import { useSvgId } from "@/shared/christmas";

interface NeonFrameProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  viewBox: string;
  /** 네온 빛이 번지는 정도 (viewBox 단위) */
  glow?: number;
  children: ReactNode;
}

/** 선 둘레로 네온 빛이 번지게 그린다. */
export default function NeonFrame({ viewBox, glow = 1.6, children, ...rest }: NeonFrameProps) {
  const id = useSvgId();
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" overflow="visible" {...rest}>
      <defs>
        <filter id={`${id}glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={glow} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id}glow)`}>{children}</g>
    </svg>
  );
}
