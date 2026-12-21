/** 학생이 고른 학교와 학반. 로그인 없이 이 기기(localStorage)에만 저장한다. */
export interface SchoolProfile {
  /** 시도교육청코드 (ATPT_OFCDC_SC_CODE) */
  atptCode: string;
  /** 행정표준코드 (SD_SCHUL_CODE) */
  schoolCode: string;
  schoolName: string;
  /** 학교종류명 (예: 고등학교). 시간표 API를 고를 때 쓴다. */
  schoolKind: string;
  grade: number;
  classNumber: number;
}

/** 학교 검색 결과 한 줄 */
export interface SchoolSearchItem {
  atptCode: string;
  schoolCode: string;
  schoolName: string;
  schoolKind: string;
  address: string;
}

/* ---------- NEIS 학교기본정보 (GET /schoolInfo) ---------- */

export interface SchoolInfoRow {
  ATPT_OFCDC_SC_CODE: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  SCHUL_KND_SC_NM: string;
  ORG_RDNMA: string | null;
}

interface NeisResult {
  CODE: string;
  MESSAGE: string;
}

export interface SchoolInfoResponse {
  /** 데이터가 있을 때만 온다. [0]은 head, [1]은 row */
  schoolInfo?: { head?: unknown[]; row?: SchoolInfoRow[] }[];
  /** 데이터가 없거나(INFO-200) 요청이 잘못됐을 때 schoolInfo 대신 온다. */
  RESULT?: NeisResult;
}
