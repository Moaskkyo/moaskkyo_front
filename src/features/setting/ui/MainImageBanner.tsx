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
  flex-shrink: 0;
  width: 460px;
  height: 264px;
  overflow: hidden;
  background-color: ${colors.primaryTint};
  border-radius: 16px;

  html[data-theme="light"] & {
    background-image: radial-gradient(ellipse at 92% 10%, #d0f0e8, transparent 58%),
      linear-gradient(145deg, #f0e7ff, #d9ccfa);
  }

  html[data-theme="dark"] & {
    background-image: radial-gradient(ellipse at 92% 10%, #235553, transparent 58%),
      linear-gradient(145deg, #453264, #281f45);
  }
`;

const Placeholder = styled.span`
  color: ${colors.primary};
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;

  html:is([data-theme="light"], [data-theme="dark"]) & {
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
