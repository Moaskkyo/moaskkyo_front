import { API } from "./base";
import { readSchool } from "@/entities/school";
import type { MealResponse } from "../model/type";
const key = import.meta.env.VITE_NEIS_KEY;

const getMeal = async (from: string, to: string = from) => {
  const school = readSchool();
  if (!school) return null;

  return await API.get<MealResponse>("/mealServiceDietInfo", {
    params: {
      KEY: key,
      Type: "json",
      pIndex: 1,
      pSize: 100,
      ATPT_OFCDC_SC_CODE: school.atptCode,
      SD_SCHUL_CODE: school.schoolCode,
      MLSV_FROM_YMD: from,
      MLSV_TO_YMD: to,
    },
  });
};

export default getMeal;
