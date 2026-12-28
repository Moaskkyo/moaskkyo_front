import styled from "@emotion/styled";
import { useRef, useState, type ChangeEvent } from "react";
import {
  MAIN_IMAGE_ACCEPT,
  MAIN_IMAGE_MAX_BYTES,
  MAIN_IMAGE_TYPES,
  NOT_SUPPORTED_ERROR,
  TOO_LARGE_ERROR,
  UPLOAD_FAILED_ERROR,
  type MainImageError,
} from "@/features/setting/model/mainImage";
import {
  isQuotaExceededError,
  readFileAsDataUrl,
  useMainImageStore,
} from "@/features/setting/model/mainImageStore";
import ImagePositionEditor from "@/features/setting/ui/ImagePositionEditor";
import { Card, CardDescription, CardTitle } from "@/shared/SettingCard";
import { colors } from "@/shared/styles/colors";
import { showToast } from "@/shared/ui/toast";

interface MainImageCardProps {
  onChanged?: () => void;
}

export default function MainImageCard({ onChanged }: MainImageCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<MainImageError | null>(null);
  const mainImage = useMainImageStore((state) => state.image);
  const setImage = useMainImageStore((state) => state.setImage);
  const [isPending, setIsPending] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const saveImage = async (file: File) => {
    setIsPending(true);
    try {
      setImage(await readFileAsDataUrl(file));
      setError(null);
      onChanged?.();
    } catch (saveError) {
      console.error("메인 이미지를 저장하지 못했어요.", saveError);
      setError(isQuotaExceededError(saveError) ? TOO_LARGE_ERROR : UPLOAD_FAILED_ERROR);
    } finally {
      setIsPending(false);
    }
  };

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
    void saveImage(file);
  };

  return (
    <Card>
      <Row>
        {mainImage ? (
          <ImagePositionEditor
            image={mainImage}
            isEditing={isEditing}
          />
        ) : (
          <Preview>
            <PreviewLogo>모앗꾜</PreviewLogo>
            <PreviewCaption>현재 이미지</PreviewCaption>
          </Preview>
        )}
        <Info>
          <CardTitle>메인 이미지</CardTitle>
          <Description>PNG, JPG, GIF, WEBP 파일(2MB 이하)을 올릴 수 있어요. 이 기기에만 저장돼요</Description>
          <Buttons>
            <ChangeButton
              type="button"
              disabled={isPending}
              onClick={() => inputRef.current?.click()}
            >
              {isPending ? "저장 중..." : "이미지 변경"}
            </ChangeButton>
            {mainImage && (
              <AdjustButton
                type="button"
                $editing={isEditing}
                onClick={() => {
                  // 완료를 누르면 조정한 위치·크기가 저장된 것을 알려 준다.
                  if (isEditing) showToast("이미지 위치·크기가 수정되었습니다!");
                  setIsEditing(!isEditing);
                }}
              >
                {isEditing ? "완료" : "위치·크기 조정"}
              </AdjustButton>
            )}
          </Buttons>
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
  background-color: ${colors.primaryTint};
  border: 1px solid ${colors.primaryBorder};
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

const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
`;

const Description = styled(CardDescription)`
  margin-top: 2px;
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`;

const ChangeButton = styled.button`
  height: 44px;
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

/** 조정 중에는 "완료" 버튼이 되므로 눈에 띄게 채운다. */
const AdjustButton = styled.button<{ $editing: boolean }>`
  height: 44px;
  padding: 0 16px;
  border: 1px solid ${colors.primaryBorder};
  border-radius: 12px;
  background-color: ${({ $editing }) => ($editing ? colors.accent : colors.surface)};
  border-color: ${({ $editing }) => ($editing ? colors.accent : colors.primaryBorder)};
  color: ${({ $editing }) => ($editing ? colors.onPrimary : colors.primary)};
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background-color: ${({ $editing }) => ($editing ? colors.accent : colors.primarySoft)};
    opacity: ${({ $editing }) => ($editing ? 0.9 : 1)};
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
  color: ${colors.textSubtle};
  font-size: 14px;
  line-height: 20px;
`;

const HiddenInput = styled.input`
  display: none;
`;
