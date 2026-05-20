"use client";

import { formatDuration } from "@/src/srsserver/SRSserverDashboard/utils/formatDuration";

interface Client {
  id?: string;
  ip?: string;
  type?: string;
  alive?: number;
}

interface Props {
  clients: Client[];
}

export default function ConnectedClientsTable({
  clients,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081028] p-4 md:p-6 transition-colors">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-bold">
            Connected Clients
          </h2>

          <p className="mt-1 text-sm md:text-base text-slate-500 dark:text-slate-400">
            Active stream viewers and publishers
          </p>
        </div>

        <div className="w-fit rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 px-4 py-2 text-sm font-medium">
          {clients.length} Clients
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
              <th className="px-2 py-4 text-left">
                Client ID
              </th>

              <th className="px-2 py-4 text-left">
                IP Address
              </th>

              <th className="px-2 py-4 text-left">
                Connection Duration
              </th>

              <th className="px-2 py-4 text-left">
                Client Type
              </th>

              <th className="px-2 py-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {clients.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-slate-500 dark:text-slate-400"
                >
                  No connected clients
                </td>
              </tr>
            )}

            {clients.map((client, index) => (
              <tr
                key={client.id || index}
                className="border-b border-slate-200 dark:border-slate-800 transition-colors hover:bg-slate-100 dark:hover:bg-slate-900/40"
              >
                <td className="px-2 py-4 font-medium">
                  {client.id || "Unknown"}
                </td>

                <td className="px-2 py-4 text-cyan-400">
                  {client.ip || "Unknown"}
                </td>

                <td className="px-2 py-4">
                  {formatDuration(
                    client.alive || 0
                  )}
                </td>

                <td className="px-2 py-4">
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 px-3 py-1 text-xs">
                    {client.type || "Viewer"}
                  </span>
                </td>

                <td className="px-2 py-4">
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">
                    Connected
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}