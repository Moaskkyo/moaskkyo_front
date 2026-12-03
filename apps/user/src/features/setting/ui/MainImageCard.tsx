import styled from "@emotion/styled";
import { useRef, useState, type ChangeEvent } from "react";
import { useMainImage } from "@/features/setting/api/useMainImage";
import {
  getUpdateMainImageError,
  useUpdateMainImage,
} from "@/features/setting/api/useUpdateMainImage";
import {
  MAIN_IMAGE_ACCEPT,
  MAIN_IMAGE_MAX_BYTES,
  MAIN_IMAGE_TYPES,
  NOT_SUPPORTED_ERROR,
  TOO_LARGE_ERROR,
  toMainImageSrc,
  type MainImageError,
} from "@/features/setting/model/mainImage";
import { Card, CardDescription, CardTitle } from "@/features/setting/ui/SettingCard";
import { colors } from "@/shared/styles/colors";

interface MainImageCardProps {
  onChanged?: () => void;
}

export default function MainImageCard({ onChanged }: MainImageCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<MainImageError | null>(null);
  const { data: mainImage } = useMainImage();
  const { mutate: updateMainImage, isPending } = useUpdateMainImage();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!MAIN_IMAGE_TYPES.includes(file.type)) {
      setError(NOT_SUPPORTED_ERROR);
      return;
    }
    if (file.size > MAIN_IMAGE_MAX_BYTES) {
      setError(TOO_LARGE_ERROR);
      return;
    }
    setError(null);
    updateMainImage(file, {
      onSuccess: () => onChanged?.(),
      onError: (uploadError) => setError(getUpdateMainImageError(uploadError)),
    });
  };

  return (
    <Card>
      <Row>
        <Preview>
          {mainImage && !mainImage.isDefault ? (
            <PreviewImage src={toMainImageSrc(mainImage.imageUrl)} alt="현재 메인 이미지" />
          ) : (
            <>
              <PreviewLogo>모앗꾜</PreviewLogo>
              <PreviewCaption>현재 이미지</PreviewCaption>
            </>
          )}
        </Preview>
        <Info>
          <CardTitle>메인 이미지</CardTitle>
          <Description>PNG, JPG, GIF, WEBP 파일을 올릴 수 있어요</Description>
          <ChangeButton
            type="button"
            disabled={isPending}
            onClick={() => inputRef.current?.click()}
          >
            {isPending ? "올리는 중..." : "이미지 변경"}
          </ChangeButton>
          {error && (
            <ErrorBox role="alert">
              <ErrorTitle>{error.title}</ErrorTitle>
              <ErrorHint>{error.hint}</ErrorHint>
            </ErrorBox>
          )}
        </Info>
      </Row>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept={MAIN_IMAGE_ACCEPT}
        onChange={handleFileChange}
      />
    </Card>
  );
}

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const Preview = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-shrink: 0;
  width: 280px;
  height: 160px;
  overflow: hidden;
  background-color: #dbeafe;
  border: 1px solid #bfdbfe;
  border-radius: 12px;
`;

const PreviewLogo = styled.span`
  color: ${colors.primary};
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
`;

const PreviewCaption = styled.span`
  color: ${colors.primaryStrong};
  font-size: 12px;
  line-height: 16px;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
`;

const Description = styled(CardDescription)`
  margin-top: 2px;
`;

const ChangeButton = styled.button`
  height: 44px;
  margin-top: 16px;
  padding: 0 16px;
  border: none;
  border-radius: 12px;
  background-color: ${colors.primary};
  color: ${colors.surface};
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryStrong};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorBox = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 12px;
`;

const ErrorTitle = styled.span`
  color: ${colors.danger};
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
`;

const ErrorHint = styled.span`
  color: #475569;
  font-size: 14px;
  line-height: 20px;
`;

const HiddenInput = styled.input`
  display: none;
`;
