import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";

interface TitleProps {
  title: string;
  description: string;
}

export default function Title({ title, description }: TitleProps) {
  return (
    <Wrapper>
      <Heading>{title}</Heading>
      <Description>{description}</Description>
    </Wrapper>
  );
}

const Wrapper = styled.div``;

const Heading = styled.h1`
  margin: 0;
  color: ${colors.textStrong};
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
`;

const Description = styled.p`
  margin: 8px 0 0;
  color: ${colors.textSubtle};
  font-size: 14px;
  line-height: 20px;
`;
