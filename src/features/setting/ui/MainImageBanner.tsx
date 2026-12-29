import styled from "@emotion/styled";
import { toImageStyle, useMainImageStore } from "@/features/setting/model/mainImageStore";
import { colors } from "@/shared/styles/colors";

export default function MainImageBanner() {
  const mainImage = useMainImageStore((state) => state.image);
  const position = useMainImageStore((state) => state.position);

  return (
    <Banner>
      {mainImage ? (
        <BannerImage
          src={mainImage}
          alt="메인 이미지"
          style={toImageStyle(position)}
        />
      ) : (
        <Placeholder>메인 이미지</Placeholder>
      )}
    </Banner>
  );
}

const Banner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  width: 100%;
  height: 300px;
  overflow: hidden;
  background-color: ${colors.primaryTint};
  border-radius: 16px;

  html[data-theme="light"] & {
    background-image: radial-gradient(ellipse at 90% 8%, #ffe2c1, transparent 60%),
      linear-gradient(145deg, #d7f2e9, #a5dbce);
  }

  html[data-theme="dark"] & {
    background-image: radial-gradient(ellipse at 90% 8%, #80563d, transparent 60%),
      linear-gradient(145deg, #32645b, #1e3d40);
  }

  html:is([data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    background-image: linear-gradient(145deg, ${colors.primaryTint}, ${colors.primarySoft});
  }
`;

const Placeholder = styled.span`
  color: ${colors.primary};
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    padding: 8px 16px;
    border: 1px solid ${colors.primaryBorder};
    border-radius: 999px;
    background: ${colors.surface};
    color: ${colors.primaryStrong};
  }
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
