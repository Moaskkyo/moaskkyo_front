import styled from "@emotion/styled";

const logoUrl = `${import.meta.env.BASE_URL}moaskkyo-logo.webp`;

export default function BrandMark({ size }: { size: number }) {
  return (
    <Frame $size={size} aria-hidden="true">
      <Logo src={logoUrl} alt="" width={size} height={size} />
    </Frame>
  );
}

const Frame = styled.span<{ $size: number }>`
  display: inline-flex;
  flex: none;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  overflow: hidden;
  border-radius: 24%;
`;

const Logo = styled.img`
  display: block;
  transform: scale(1.55) translateX(-2%);
`;
