import { neisApi } from "@/shared/api";
import type {
  SchoolInfoResponse,
  SchoolSearchItem,
} from "@/entities/school/model/types";

const NEIS_KEY = import.meta.env.VITE_NEIS_KEY;
/** 해당하는 데이터가 없음. 에러가 아니라 빈 결과다. */
const NO_DATA_CODE = "INFO-200";
const PAGE_SIZE = 30;

const searchSchools = async (keyword: string): Promise<SchoolSearchItem[]> => {
  const response = await neisApi.get<SchoolInfoResponse>("/schoolInfo", {
    params: {
      KEY: NEIS_KEY,
      Type: "json",
      pIndex: 1,
      pSize: PAGE_SIZE,
      SCHUL_NM: keyword,
    },
  });

  const { schoolInfo, RESULT } = response.data;
  if (schoolInfo) {
    const rows = schoolInfo.find((item) => item.row)?.row ?? [];
    return rows.map((row) => ({
      atptCode: row.ATPT_OFCDC_SC_CODE,
      schoolCode: row.SD_SCHUL_CODE,
      schoolName: row.SCHUL_NM,
      schoolKind: row.SCHUL_KND_SC_NM,
      address: row.ORG_RDNMA ?? "",
    }));
  }
  if (RESULT?.CODE === NO_DATA_CODE) return [];

  // NEIS는 인증키 오류 등도 200으로 내려주므로 RESULT 코드로 실패를 판단한다.
  throw new Error(`NEIS 학교 검색 실패: ${RESULT?.CODE ?? "응답 형식 오류"}`);
};

export default searchSchools;
