import styled from "@emotion/styled";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  CENTER_POSITION,
  MAX_ZOOM,
  MIN_ZOOM,
  clampPercent,
  clampZoom,
  toImageStyle,
  useMainImageStore,
  type ImagePosition,
} from "@/features/setting/model/mainImageStore";
import { colors } from "@/shared/styles/colors";

/** 방향키 한 번에 움직이는 양(%) */
const KEY_STEP = 5;
/** +/- 키 한 번에 바뀌는 배율 */
const ZOOM_KEY_STEP = 0.1;

const KEY_DIRECTIONS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

interface DragStart {
  pointerX: number;
  pointerY: number;
  position: ImagePosition;
  /** 상자 밖으로 넘치는 이미지 크기(px). 0이면 그 방향으로는 움직일 수 없다. */
  overflowX: number;
  overflowY: number;
}

interface ImagePositionEditorProps {
  image: string;
  /** true일 때만 끌기·크기 조절을 보여 준다. 켜고 끄는 버튼은 카드의 "위치·크기 조정"/"완료" 버튼이다. */
  isEditing: boolean;
}

/**
 * 메인 이미지 미리보기를 끌어서 보여 줄 부분을 고르고, 슬라이더로 크기를 키운다.
 * 미리보기와 홈 배너는 비율이 같아서 여기서 맞춘 위치가 홈에서도 그대로 보인다.
 */
export default function ImagePositionEditor({ image, isEditing }: ImagePositionEditorProps) {
  const savedPosition = useMainImageStore((state) => state.position);
  const setPosition = useMainImageStore((state) => state.setPosition);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<DragStart | null>(null);
  // 끄는 동안에는 화면만 바꾸고, 손을 뗄 때 한 번 저장한다.
  const [draft, setDraft] = useState<ImagePosition | null>(null);
  const position = draft ?? savedPosition;

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const element = imageRef.current;
    if (!element || !element.naturalWidth || !element.naturalHeight) return;

    const box = event.currentTarget.getBoundingClientRect();
    // object-fit: cover로 그려진 이미지 크기에 확대 배율까지 곱한 실제 크기
    const scale =
      Math.max(box.width / element.naturalWidth, box.height / element.naturalHeight) *
      position.zoom;
    dragRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      position,
      overflowX: element.naturalWidth * scale - box.width,
      overflowY: element.naturalHeight * scale - box.height,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragRef.current;
    if (!start) return;
    // 이미지를 오른쪽으로 끌면 왼쪽 부분이 보여야 하므로 위치 값은 반대로 움직인다.
    const moveBy = (delta: number, overflow: number) =>
      overflow > 0 ? (-delta / overflow) * 100 : 0;
    setDraft({
      ...start.position,
      x: clampPercent(start.position.x + moveBy(event.clientX - start.pointerX, start.overflowX)),
      y: clampPercent(start.position.y + moveBy(event.clientY - start.pointerY, start.overflowY)),
    });
  };

  const finishDrag = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (draft) setPosition(draft);
    setDraft(null);
  };

  // 슬라이더도 끄는 동안에는 화면만 바꾸고, 손을 떼면 저장한다.
  const finishSlide = () => {
    if (dragRef.current || !draft) return;
    setPosition(draft);
    setDraft(null);
  };

  const changeZoom = (zoom: number) => {
    setPosition({ ...position, zoom: clampZoom(Math.round(zoom * 100) / 100) });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "+" || event.key === "=" || event.key === "-") {
      event.preventDefault();
      changeZoom(position.zoom + (event.key === "-" ? -ZOOM_KEY_STEP : ZOOM_KEY_STEP));
      return;
    }
    const direction = KEY_DIRECTIONS[event.key];
    if (!direction) return;
    event.preventDefault();
    setPosition({
      ...position,
      x: clampPercent(position.x + direction[0] * KEY_STEP),
      y: clampPercent(position.y + direction[1] * KEY_STEP),
    });
  };

  const isDefault =
    position.x === CENTER_POSITION.x &&
    position.y === CENTER_POSITION.y &&
    position.zoom === CENTER_POSITION.zoom;

  if (!isEditing) {
    return (
      <StaticFrame>
        <Image src={image} alt="현재 메인 이미지" style={toImageStyle(position)} />
      </StaticFrame>
    );
  }

  return (
    <Wrapper>
      <Frame
        role="slider"
        tabIndex={0}
        aria-label="메인 이미지 위치. 끌거나 방향키로 옮기고, +와 - 키로 크기를 바꿀 수 있어요"
        aria-valuetext={`가로 ${Math.round(position.x)}%, 세로 ${Math.round(position.y)}%`}
        $dragging={draft !== null}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
      >
        <Image
          ref={imageRef}
          src={image}
          alt="현재 메인 이미지"
          draggable={false}
          style={toImageStyle(position)}
        />
        <Hint>끌어서 위치 조정</Hint>
      </Frame>
      <ZoomRow>
        <ZoomLabel htmlFor="main-image-zoom">크기</ZoomLabel>
        <ZoomButton
          type="button"
          aria-label="작게"
          disabled={position.zoom <= MIN_ZOOM}
          onClick={() => changeZoom(position.zoom - ZOOM_KEY_STEP)}
        >
          −
        </ZoomButton>
        <ZoomSlider
          id="main-image-zoom"
          type="range"
          min={MIN_ZOOM}
          max={MAX_ZOOM}
          step={0.05}
          value={draft?.zoom ?? position.zoom}
          aria-valuetext={`${Math.round(position.zoom * 100)}%`}
          onChange={(event) => setDraft({ ...position, zoom: Number(event.target.value) })}
          onPointerUp={finishSlide}
          onKeyUp={finishSlide}
          onBlur={finishSlide}
        />
        <ZoomButton
          type="button"
          aria-label="크게"
          disabled={position.zoom >= MAX_ZOOM}
          onClick={() => changeZoom(position.zoom + ZOOM_KEY_STEP)}
        >
          +
        </ZoomButton>
        <ZoomValue>{Math.round(position.zoom * 100)}%</ZoomValue>
      </ZoomRow>
      <TextButton
        type="button"
        disabled={isDefault}
        onClick={() => setPosition(CENTER_POSITION)}
      >
        원래대로
      </TextButton>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  flex-shrink: 0;
`;

const StaticFrame = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 280px;
  height: 160px;
  overflow: hidden;
  border: 1px solid ${colors.primaryBorder};
  border-radius: 12px;
`;

const Frame = styled(StaticFrame)<{ $dragging: boolean }>`
  cursor: ${({ $dragging }) => ($dragging ? "grabbing" : "grab")};
  touch-action: none;
  user-select: none;

  &:focus-visible {
    outline: 3px solid ${colors.primary};
    outline-offset: 2px;
  }
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
`;

const Hint = styled.span`
  position: absolute;
  left: 8px;
  bottom: 8px;
  padding: 4px 8px;
  border-radius: 8px;
  background-color: rgba(0, 0, 0, 0.55);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  pointer-events: none;
`;

const ZoomRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  width: 280px;
`;

const ZoomLabel = styled.label`
  margin-right: 2px;
  color: ${colors.textSubtle};
  font-size: 13px;
  font-weight: 600;
`;

const ZoomButton = styled.button`
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid ${colors.border};
  border-radius: 8px;
  background-color: ${colors.surface};
  color: ${colors.textSecondary};
  font-size: 15px;
  line-height: 1;
  font-family: inherit;
  cursor: pointer;

  &:disabled {
    color: ${colors.textDisabled};
    cursor: default;
  }
`;

const ZoomSlider = styled.input`
  flex: 1;
  min-width: 0;
  accent-color: ${colors.primary};
  cursor: pointer;
`;

const ZoomValue = styled.span`
  width: 40px;
  color: ${colors.textMuted};
  font-size: 12px;
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

const TextButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: ${colors.textMuted};
  font-size: 13px;
  font-family: inherit;
  text-decoration: underline;
  cursor: pointer;

  &:disabled {
    color: ${colors.textDisabled};
    text-decoration: none;
    cursor: default;
  }
`;
