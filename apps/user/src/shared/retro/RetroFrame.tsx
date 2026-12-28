import type { ReactNode, SVGProps } from "react";
import { useSvgId } from "@/shared/christmas";

interface RetroFrameProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  viewBox: string;
  /** 번지지 않는 각진 그림자 거리 (viewBox 단위). 0이면 그림자를 그리지 않는다. */
  shadow?: number;
  children: ReactNode;
}

/** 90년대 그래픽처럼 각지게 그리고, 남색 그림자를 번짐 없이 비스듬히 드리운다. */
export default function RetroFrame({ viewBox, shadow = 2.5, children, ...rest }: RetroFrameProps) {
  const id = useSvgId();
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      shapeRendering="crispEdges"
      {...rest}
    >
      {shadow > 0 && (
        <defs>
          <filter id={`${id}shadow`} x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx={shadow} dy={shadow} stdDeviation="0" floodColor="#0B1A8C" floodOpacity="0.9" />
          </filter>
        </defs>
      )}
      <g filter={shadow > 0 ? `url(#${id}shadow)` : undefined}>{children}</g>
    </svg>
  );
}
