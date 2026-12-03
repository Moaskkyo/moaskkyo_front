import { useQuery } from "@tanstack/react-query";
import getBirthdaySetting from "./getBirthdaySetting";

export const BIRTHDAY_SETTING_QUERY_KEY = ["setting", "birthday"] as const;

export const useBirthdaySetting = () =>
  useQuery({
    queryKey: BIRTHDAY_SETTING_QUERY_KEY,
    queryFn: getBirthdaySetting,
    retry: 1,
  });
