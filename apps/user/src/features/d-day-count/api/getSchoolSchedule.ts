import { readSchool } from "@/entities/school";
import { neisApi } from "@/shared/api";
import type { SchoolScheduleResponse } from "../model/types";

const key = import.meta.env.VITE_NEIS_KEY;
const NO_DATA_CODE = "INFO-200";

const getSchoolSchedule = async (from: string, to: string) => {
  const school = readSchool();
  if (!school) {
    throw new Error("학교 정보가 없습니다.");
  }

  const response = await neisApi.get<SchoolScheduleResponse>(
    "/SchoolSchedule",
    {
      params: {
        KEY: key,
        Type: "json",
        pIndex: 1,
        pSize: 1000,
        ATPT_OFCDC_SC_CODE: school.atptCode,
        SD_SCHUL_CODE: school.schoolCode,
        AA_FROM_YMD: from,
        AA_TO_YMD: to,
      },
    },
  );

  const { SchoolSchedule, RESULT } = response.data;

  if (RESULT && RESULT.CODE !== NO_DATA_CODE) {
    throw new Error(`학사일정 조회 실패 (${RESULT.CODE}): ${RESULT.MESSAGE}`);
  }

  return SchoolSchedule?.find((item) => item.row)?.row ?? [];
};

export default getSchoolSchedule;
