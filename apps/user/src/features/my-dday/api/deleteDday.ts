import { api } from "@/shared/api";

const deleteDday = async (ddayId: number) => {
  await api.delete(`/api/ddays/${ddayId}`);
};

export default deleteDday;
