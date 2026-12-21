import type { ReactNode, SVGProps } from "react";
import { useSvgId } from "./useSvgId";

interface StickerFrameProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  viewBox: string;
  /** 흰 테두리 두께 (viewBox 단위) */
  outline?: number;
  children: ReactNode;
}

/**
 * 스티커처럼 그림 둘레에 흰 테두리와 옅은 그림자를 두른다.
 * 장식용이라 보조기기에는 읽히지 않게 한다.
 */
export default function StickerFrame({
  viewBox,
  outline = 3,
  children,
  ...rest
}: StickerFrameProps) {
  const id = useSvgId();
  const filterId = `${id}-sticker`;

  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      {...rest}
    >
      <defs>
        <filter
          id={filterId}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feMorphology in="SourceAlpha" operator="dilate" radius={outline} result="grow" />
          <feFlood floodColor="#ffffff" />
          <feComposite in2="grow" operator="in" result="outline" />
          <feDropShadow
            in="outline"
            dx="0"
            dy="2.5"
            stdDeviation="2.5"
            floodColor="#4a1d14"
            floodOpacity="0.22"
            result="shadow"
          />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>{children}</g>
    </svg>
  );
}
