import styled from "@emotion/styled";
import { useBirthday } from "../api/useBirthday";

export default function BirthdayBanner() {
  const { data } = useBirthday();

  if (!data?.isBirthday) return null;

  return (
    <Banner role="status">
      오늘은 {data.name}님의 생일입니다! 생일을 축하해주세요!
    </Banner>
  );
}

const Banner = styled.div`
  margin-bottom: 24px;
  padding: 15px 20px;
  background-color: #fff1d1;
  border: 1px solid #ffb020;
  border-radius: 10px;
  color: #8a4b00;
  font-size: 15px;
  font-weight: 500;
  line-height: 21px;
`;
