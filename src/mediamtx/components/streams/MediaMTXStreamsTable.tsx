"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDeleteStream } from "@/src/mediamtx/hooks/api/useDeleteStream";
import { getProtocol } from "@/src/mediamtx/utils/getProtocol";

export interface MediaMTXStream {
  name: string;
  sourceType: string;
  sourceReady: boolean;
  readers?: number;
  runOnInit?: string;
}

interface Props {
  streams: MediaMTXStream[];
}

export default function MediaMTXStreamsTable({ streams }: Props) {
  const router = useRouter();
  const { mutate: deleteStreamMutation } = useDeleteStream();

  const handleView = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    router.push(`/Streams/${name}`);
    toast.success("Opening stream");
  };

  const handleDelete = (e: React.MouseEvent, streamName: string) => {
    e.stopPropagation();

    if (confirm(`Are you sure you want to delete stream "${streamName}"?`)) {
      deleteStreamMutation(streamName);
    }
  };

  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          {/* HEADER */}
          <thead className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Stream Name
              </th>
              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Protocol
              </th>
              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Status
              </th>
              <th className="text-left p-5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Action
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {streams.map((stream) => (
              <tr
                key={stream.name}
                className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900/40 transition-colors"
              >
                {/* NAME */}
                <td className="p-5">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {stream.name}
                    </h3>
                    {stream.readers !== undefined && (
                      <p className="text-xs text-slate-500 mt-1">
                        Readers: {stream.readers}
                      </p>
                    )}
                  </div>
                </td>

                {/* PROTOCOL */}
                <td className="p-5">
                  {(() => {
                    const protocol = getProtocol(stream);
                    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-lg uppercase tracking-wider inline-block";
                    
                    let colorClasses = "";
                    if (protocol === "RTMP") colorClasses = "bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.2)]";
                    else if (protocol === "SRT") colorClasses = "bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.2)]";
                    else if (protocol === "RAW") colorClasses = "bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]";
                    else if (protocol === "WAITING") colorClasses = "bg-slate-500/10 text-slate-400 border border-slate-500/20 animate-pulse shadow-[0_0_10px_rgba(100,116,139,0.2)]";
                    else colorClasses = "bg-red-500/10 text-red-400 border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]";

                    return (
                      <span className={`${baseClasses} ${colorClasses}`}>
                        {protocol}
                      </span>
                    );
                  })()}
                </td>

                {/* STATUS */}
                <td className="p-5">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex ${
                      stream.sourceReady
                        ? "bg-green-500/20 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {stream.sourceReady ? "ONLINE" : "OFFLINE"}
                  </div>
                </td>

                {/* ACTION */}
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => handleView(e, stream.name)}
                      className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-400 text-xs hover:bg-blue-500/30 transition-colors"
                    >
                      View
                    </button>

                    <button
                      onClick={(e) => handleDelete(e, stream.name)}
                      className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-xs hover:bg-red-500/30 transition-colors"
                    >
                      Delete
                    </button>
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