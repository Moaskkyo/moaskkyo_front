import { neisApi } from "@/shared/api";
import type {
  StudentClass,
  TimetableEndpoint,
  TimetableResponse,
  TimetableRow,
} from "../model/types";

const NEIS_KEY = import.meta.env.VITE_NEIS_KEY;
/** 해당하는 데이터가 없음. 에러가 아니라 빈 시간표다. */
const NO_DATA_CODE = "INFO-200";

const getEndpoint = (schoolKind: string): TimetableEndpoint => {
  if (schoolKind === "초등학교") return "elsTimetable";
  if (schoolKind === "중학교") return "misTimetable";
  return "hisTimetable";
};

interface GetClassTimetableParams {
  student: StudentClass;
  from: string;
  to: string;
}

const getClassTimetable = async ({
  student,
  from,
  to,
}: GetClassTimetableParams): Promise<TimetableRow[]> => {
  const endpoint = getEndpoint(student.schoolKind);
  const response = await neisApi.get<TimetableResponse>(`/${endpoint}`, {
    params: {
      Type: "json",
      KEY: NEIS_KEY,
      ATPT_OFCDC_SC_CODE: student.atptCode,
      SD_SCHUL_CODE: student.schoolCode,
      GRADE: student.grade,
      CLASS_NM: student.classNumber,
      TI_FROM_YMD: from,
      TI_TO_YMD: to,
      pSize: 100,
    },
  });

  const { [endpoint]: timetable, RESULT } = response.data;
  if (timetable) {
    return timetable.find((item) => item.row)?.row ?? [];
  }
  if (RESULT?.CODE === NO_DATA_CODE) return [];

  // NEIS는 인증키 오류 등도 200으로 내려주므로 RESULT 코드로 실패를 판단한다.
  throw new Error(`NEIS 시간표 조회 실패: ${RESULT?.CODE ?? "응답 형식 오류"}`);
};

export default getClassTimetable;
