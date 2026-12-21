export type {
  SchoolProfile,
  SchoolSearchItem,
} from "@/entities/school/model/types";
export {
  getMaxGrade,
  readSchool,
  useSchoolStore,
} from "@/entities/school/model/store";
export {
  SCHOOL_SEARCH_MIN_LENGTH,
  useSchoolSearch,
} from "@/entities/school/api/useSchoolSearch";
