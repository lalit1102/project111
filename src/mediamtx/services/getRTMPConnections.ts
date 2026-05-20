import { api } from "./axios";

export const getRTMPConnections = async () => {
  const response = await api.get("/v3/rtmpconns/list");
  return response.data;
};
