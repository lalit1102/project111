"use client";

import { formatBytes } from "@/src/srsserver/SRSserverDashboard/utils/formatBytes";

import { formatDuration } from "@/src/srsserver/SRSserverDashboard/utils/formatDuration";

interface Props {
  serverName: string;

  streams: number;

  clients: number;

  cpuUsage: number;

  ramUsage: number;

  activeConnections: number;

  inboundTraffic: number;

  outboundTraffic: number;

  uptime: number;

  online?: boolean;
}

export default function ServerStatsTable({
  serverName,

  streams,

  clients,

  cpuUsage,

  ramUsage,

  activeConnections,

  inboundTraffic,

  outboundTraffic,

  uptime,

  online = true,
}: Props) {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold">
          Server Statistics
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Live SRS server overview
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 dark:bg-[#0f172a]">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Server
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Status
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Streams
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Clients
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                CPU
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                RAM
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Connections
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Network
              </th>

              <th className="text-left p-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                Uptime
              </th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-gray-200 dark:border-gray-800">
              <td className="p-4 font-medium">
                {serverName}
              </td>

              <td className="p-4">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    online
                      ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                      : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
                  }`}
                >
                  {online
                    ? "Online"
                    : "Offline"}
                </span>
              </td>

              <td className="p-4">
                {streams}
              </td>

              <td className="p-4">
                {clients}
              </td>

              <td className="p-4">
                {cpuUsage.toFixed(2)}%
              </td>

              <td className="p-4">
                {ramUsage.toFixed(2)}%
              </td>

              <td className="p-4">
                {activeConnections}
              </td>

              <td className="p-4">
                <div className="space-y-1">
                  <div>
                    ↓{" "}
                    {formatBytes(
                      inboundTraffic
                    )}
                  </div>

                  <div>
                    ↑{" "}
                    {formatBytes(
                      outboundTraffic
                    )}
                  </div>
                </div>
              </td>

              <td className="p-4">
                {formatDuration(
                  uptime
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}