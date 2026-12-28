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
`;

const Placeholder = styled.span`
  color: ${colors.primary};
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
