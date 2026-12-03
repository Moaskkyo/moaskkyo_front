import { api } from "@/shared/api";
import type { BirthdaySettingResponse, UpdateBirthdaySettingRequest } from "../model/types";

const patchBirthdaySetting = async (body: UpdateBirthdaySettingRequest) => {
  const response = await api.patch<BirthdaySettingResponse>("/api/setting/birthday", body);

  return response.data;
};

export default patchBirthdaySetting;
