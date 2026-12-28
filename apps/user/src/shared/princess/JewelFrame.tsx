import type { ReactNode, SVGProps } from "react";
import { useSvgId } from "@/shared/christmas";

interface JewelFrameProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  viewBox: string;
  children: ReactNode;
}

/** 공주 테마 그림 틀. 스티커 테두리 없이 부드러운 그림자만 살짝 드리운다. */
export default function JewelFrame({ viewBox, children, ...rest }: JewelFrameProps) {
  const id = useSvgId();
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" overflow="visible" {...rest}>
      <defs>
        <filter id={`${id}shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#6E5560" floodOpacity="0.18" />
        </filter>
      </defs>
      <g filter={`url(#${id}shadow)`}>{children}</g>
    </svg>
  );
}
