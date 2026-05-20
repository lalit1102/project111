"use client";
import { useRouter } from "next/navigation";

interface Props {
  streams: any[];
}

export default function StreamsTable({
  streams,
}: Props)

{
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Stream
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                App
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Clients
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Incoming
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Outgoing
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Resolution
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Codec
              </th>

              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {streams.map((stream) => (
              <tr
                key={stream.id}
                onClick={() =>
                  router.push(`/Stream/${stream.serverId}-${stream.id}`)
                }
                className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900/40 transition-colors cursor-pointer"
              >
                <td className="p-5">
                  <div>
                    <h3
                      className="font-semibold max-w-[250px] truncate"
                      title={stream.name}
                    >
                      {stream.name}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {stream.id}
                    </p>
                  </div>
                </td>

                <td className="p-5">
                  <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs inline-flex">
                    {stream.app}
                  </div>
                </td>

                <td className="p-5 font-semibold">
                  {stream.clients || 0}
                </td>

                <td className="p-5">
                  <span className="text-cyan-400 font-semibold">
                    {stream.kbps?.recv_30s || 0}
                  </span>{" "}
                  kbps
                </td>

                <td className="p-5">
                  <span className="text-purple-400 font-semibold">
                    {stream.kbps?.send_30s || 0}
                  </span>{" "}
                  kbps
                </td>

                <td className="p-5">
                  {stream.video
                    ? `${stream.video?.width || 0}×${
                        stream.video?.height || 0
                      }`
                    : "N/A"}
                </td>

                <td className="p-5">
                  {stream.video?.codec || "Unknown"}
                </td>

                <td className="p-5">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex ${
                      stream.publish?.active
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {stream.publish?.active
                      ? "ACTIVE"
                      : "OFFLINE"}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}