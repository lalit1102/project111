import { api } from "./axios";

export const createStream = async (
  uniqueName: string,
  body: {
    source: string;
    runOnInit: string;
  }
) => {
  const response = await api.post(
    `/v3/config/paths/add/${uniqueName}`,
    body
  );

  return response.data;
};