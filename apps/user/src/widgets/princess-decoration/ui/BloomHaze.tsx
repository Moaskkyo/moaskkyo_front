import styled from "@emotion/styled";
import { Lily } from "@/shared/princess";

/** 카드 뒤 바탕에 흐릿하게 번진 큰 백합. 사진의 아웃포커스처럼 보이게 한다. */
export default function BloomHaze() {
  return (
    <Layer aria-hidden="true">
      <Bloom style={{ left: 180, top: "30%", width: 340, rotate: "-20deg" }}>
        <Lily width="100%" />
      </Bloom>
      <Bloom style={{ right: "18%", top: -60, width: 260, rotate: "30deg" }}>
        <Lily width="100%" />
      </Bloom>
      <Bloom style={{ right: "34%", bottom: -80, width: 300, rotate: "8deg" }}>
        <Lily width="100%" />
      </Bloom>
    </Layer>
  );
}

const Layer = styled.div`
  position: fixed;
  inset: 0;
  /* 바탕색 바로 위, 모든 내용 아래에 깐다. */
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
`;

const Bloom = styled.div`
  position: absolute;
  line-height: 0;
  filter: blur(18px);
  opacity: 0.45;
`;
