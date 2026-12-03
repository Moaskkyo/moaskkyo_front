import { api } from "@/shared/api";
import type { BirthdayResponse } from "../model/types";

const getBirthday = async () => {
  const response = await api.get<BirthdayResponse>("/api/user/birthday");

  return response.data;
};

export default getBirthday;
