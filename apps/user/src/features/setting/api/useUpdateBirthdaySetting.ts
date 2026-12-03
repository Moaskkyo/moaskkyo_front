import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateBirthdaySettingRequest } from "../model/types";
import patchBirthdaySetting from "./patchBirthdaySetting";
import { BIRTHDAY_SETTING_QUERY_KEY } from "./useBirthdaySetting";

export const useUpdateBirthdaySetting = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: UpdateBirthdaySettingRequest) => patchBirthdaySetting(body),
    // 서버가 돌려준 값으로 맞춰 화면과 저장된 값이 어긋나지 않게 한다.
    onSuccess: (setting) => {
      queryClient.setQueryData(BIRTHDAY_SETTING_QUERY_KEY, setting);
    },
  });
};
