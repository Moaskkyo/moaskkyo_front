import { readSchool } from "@/entities/school";
import { neisApi } from "@/shared/api";
import type { DateKeyRange } from "@/shared/lib/date";
import { toSchedules, toYmd } from "@/entities/schedule/model/lib";
import type { SchoolScheduleResponse } from "@/entities/schedule/model/types";

const NEIS_KEY = import.meta.env.VITE_NEIS_KEY;
/** 해당하는 데이터가 없음. 에러가 아니라 빈 일정이다. */
const NO_DATA_CODE = "INFO-200";
/** 캘린더 한 화면(최대 42일)은 이 안에 들어온다. */
const PAGE_SIZE = 1000;

const getAcademicSchedules = async ({ startDate, endDate }: DateKeyRange) => {
  const school = readSchool();
  if (!school) throw new Error("학교 정보가 없습니다.");

  const response = await neisApi.get<SchoolScheduleResponse>("/SchoolSchedule", {
    params: {
      KEY: NEIS_KEY,
      Type: "json",
      pIndex: 1,
      pSize: PAGE_SIZE,
      ATPT_OFCDC_SC_CODE: school.atptCode,
      SD_SCHUL_CODE: school.schoolCode,
      AA_FROM_YMD: toYmd(startDate),
      AA_TO_YMD: toYmd(endDate),
    },
  });

  const { SchoolSchedule, RESULT } = response.data;
  if (SchoolSchedule) {
    return toSchedules(SchoolSchedule.find((item) => item.row)?.row ?? []);
  }
  if (RESULT?.CODE === NO_DATA_CODE) return [];

  // NEIS는 인증키 오류 등도 200으로 내려주므로 RESULT 코드로 실패를 판단한다.
  throw new Error(`NEIS 학사일정 조회 실패: ${RESULT?.CODE ?? "응답 형식 오류"}`);
};

export default getAcademicSchedules;
