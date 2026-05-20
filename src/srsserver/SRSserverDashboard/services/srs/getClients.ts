import { Client } from "@/src/srsserver/SRSserverDashboard/types/client";
import { ServerConfig } from "@/src/srsserver/SRSserverDashboard/types/server";
import { createSrsAxiosInstance } from "./axios";

export const getClients = async (
  servers: ServerConfig[]
): Promise<Client[]> => {
  try {
    const responses = await Promise.all(
      servers.map(async (server) => {
        try {
          const api = createSrsAxiosInstance(
            server.baseUrl
          );

          const response = await api.get(
            "/api/v1/clients"
          );

          const clients = response.data.clients || [];

          return clients.map((client: Client) => ({
            ...client,
            serverId: server.id,
            serverName: server.name,
          }));
        } catch (error) {
          console.error(
            `Failed to fetch clients from ${server.name}`,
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