import { ServerConfig } from "@/src/srsserver/SRSserverDashboard/types/server";

import { createSrsAxiosInstance } from "./axios";

export const getServerStats = async (
  servers: ServerConfig[]
) => {
  try {
    const responses = await Promise.all(
      servers.map(async (server) => {
        try {
          const api =
            createSrsAxiosInstance(
              server.baseUrl
            );

          const response =
            await api.get(
              "/api/v1/system_proc_stats"
            );

          return {
            ...response.data,

            serverId: server.id,

            serverName:
              server.name,
          };
        } catch (error) {
          console.error(
            `Failed to fetch stats from ${server.name}`,
            error
          );

          return null;
        }
      })
    );

    return responses.filter(Boolean);
  } catch (error) {
    console.error(error);

    return [];
  }
};