import { create } from "zustand";

import {
  ServerConfig,
  ServerSelectionState,
} from "@/src/srsserver/SRSserverDashboard/types/server";

const predefinedServers: ServerConfig[] = [
  {
    id: "dev",
    name: "SRS Dev",
    baseUrl:
      "http://132.145.130.126:1985",
    enabled: true,
  },

  {
    id: "stage-1",
    name: "SRS Stage 1",
    baseUrl:
      "http://129.213.89.57:1985",
    enabled: true,
  },

  {
    id: "stage-2",
    name: "SRS Stage 2",
    baseUrl:
      "http://150.136.41.211:1985",
    enabled: true,
  },
];

export const useServerStore =
  create<ServerSelectionState>(
    (set, get) => ({
      servers: predefinedServers,

      selectedServerIds: [
        "dev",
      ],

      toggleServer: (
        serverId: string
      ) => {
        const selected =
          get().selectedServerIds;

        const exists =
          selected.includes(
            serverId
          );

        if (exists) {
          if (
            selected.length === 1
          )
            return;

          set({
            selectedServerIds:
              selected.filter(
                (id) =>
                  id !== serverId
              ),
          });
        } else {
          set({
            selectedServerIds:
              [
                ...selected,
                serverId,
              ],
          });
        }
      },

      selectAllServers: () => {
        const ids = get().servers.map(
          (s) => s.id
        );

        set({
          selectedServerIds: ids,
        });
      },

      clearServerSelection:
        () => {
          set({
            selectedServerIds: [
              "dev",
            ],
          });
        },

      getSelectedServers:
        () => {
          const {
            servers,
            selectedServerIds,
          } = get();

          return servers.filter(
            (server) =>
              selectedServerIds.includes(
                server.id
              )
          );
        },
    })
  );