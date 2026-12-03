import styled from "@emotion/styled";
import { useState } from "react";
import { ClassTimetable } from "@/features/class-timetable";
import { ExamTimetable } from "@/features/exam-timetable";
import SegmentTabs, { type SegmentTabOption } from "@/shared/SegmentTabs";

type TimetableTab = "class" | "exam";

const TIMETABLE_TABS: SegmentTabOption<TimetableTab>[] = [
  { value: "class", label: "수업 시간표" },
  { value: "exam", label: "시험 시간표" },
];

export default function TimeTablePage() {
  const [tab, setTab] = useState<TimetableTab>("class");

  return (
    <Wrapper>
      <div>
        <SegmentTabs options={TIMETABLE_TABS} selected={tab} onChange={setTab} />
      </div>
      {tab === "class" && <ClassTimetable />}
      {tab === "exam" && <ExamTimetable />}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
