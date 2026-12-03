import { api } from "@/shared/api";
import type { BirthdaySettingResponse } from "../model/types";

const getBirthdaySetting = async () => {
  const response = await api.get<BirthdaySettingResponse>("/api/setting/birthday");

  return response.data;
};

export default getBirthdaySetting;
