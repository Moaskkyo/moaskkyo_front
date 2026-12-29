import styled from "@emotion/styled";
import { Meal } from "@/features/meal";

export default function InformationPage() {
  return (
    <Wrapper>
      <Meal />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;
