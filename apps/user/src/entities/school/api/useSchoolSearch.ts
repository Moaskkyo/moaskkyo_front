import { useQuery } from "@tanstack/react-query";
import searchSchools from "@/entities/school/api/searchSchools";

export const SCHOOL_SEARCH_MIN_LENGTH = 2;

/** 검색 버튼을 누른 검색어로만 조회한다. 너무 짧은 검색어는 보내지 않는다. */
export const useSchoolSearch = (keyword: string) =>
  useQuery({
    queryKey: ["school-search", keyword],
    queryFn: () => searchSchools(keyword),
    enabled: keyword.length >= SCHOOL_SEARCH_MIN_LENGTH,
    staleTime: 1000 * 60 * 60,
    retry: 1,
  });
