import styled from "@emotion/styled";
import { useMainImage } from "@/features/setting/api/useMainImage";
import { toMainImageSrc } from "@/features/setting/model/mainImage";
import { colors } from "@/shared/styles/colors";

export default function MainImageBanner() {
  const { data: mainImage } = useMainImage();

  return (
    <Banner>
      {mainImage && !mainImage.isDefault ? (
        <BannerImage src={toMainImageSrc(mainImage.imageUrl)} alt="메인 이미지" />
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
  background-color: #dbeafe;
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
