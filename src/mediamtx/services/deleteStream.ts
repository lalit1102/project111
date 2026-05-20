import { api } from "./axios";

export const deleteStream = async (
  uniqueName: string
) => {
  const response = await api.delete(
    `/v3/config/paths/delete/${uniqueName}`
  );

  return response.data;
};