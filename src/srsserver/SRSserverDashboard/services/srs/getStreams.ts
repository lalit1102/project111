import { Stream } from "@/src/srsserver/SRSserverDashboard/types/stream";
import { ServerConfig } from "@/src/srsserver/SRSserverDashboard/types/server";
import { createSrsAxiosInstance } from "./axios";

export const getStreams = async (
  servers: ServerConfig[]
): Promise<Stream[]> => {
  try {
    const responses = await Promise.all(
      servers.map(async (server) => {
        try {
          const api = createSrsAxiosInstance(
            server.baseUrl
          );

          const response = await api.get(
            "/api/v1/streams"
          );

          const streams = response.data.streams || [];

          return streams.map((stream: Stream) => ({
            ...stream,
            serverId: server.id,
            serverName: server.name,
          }));
        } catch (error) {
          console.error(
            `Failed to fetch streams from ${server.name}`,
            error
          );

          return [];
        }
      })
    );

    return responses.flat();
  } catch (error) {
    console.error(error);
    return [];
  }
};