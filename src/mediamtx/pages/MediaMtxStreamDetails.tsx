"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Copy, Terminal, Cable, Users, Clock, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import MetricCard from "@/src/mediamtx/components/dashboard/MetricCard";

type Props = {
  name: string;
  sourceType?: string;
  sourceReady?: boolean;
  readers?: number;
  runOnInit?: string;
};

const MediaMtxStreamDetails = ({
  name,
  sourceType = "UNKNOWN",
  sourceReady = false,
  readers = 0,
  runOnInit,
}: Props) => {
  const router = useRouter();

  const handleCopy = (text: string, label: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              {name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Stream details and configuration
            </p>
          </div>
        </div>

        <div>
          {sourceReady ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide">LIVE / ONLINE</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-500/10 text-slate-500 border border-slate-500/20">
              <span className="relative inline-flex rounded-full h-3 w-3 bg-slate-500"></span>
              <span className="text-sm font-semibold tracking-wide">IDLE / OFFLINE</span>
            </div>
          )}
        </div>
      </div>

      {/* Analytics Grid (3 Summary Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Protocol / Source"
          value={sourceType.toUpperCase()}
          subtitle="Connection type"
          icon={<Cable size={20} />}
          iconClassName="bg-blue-500/10 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
        />
        <MetricCard
          title="Current Viewers"
          value={readers}
          subtitle="Active connections"
          icon={<Users size={20} />}
          iconClassName="bg-purple-500/10 text-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
        />
        <MetricCard
          title="Uptime / Info"
          value={sourceReady ? "Active" : "Stopped"}
          subtitle="Server path status"
          icon={<Clock size={20} />}
          iconClassName={
            sourceReady
              ? "bg-green-500/10 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              : "bg-slate-500/10 text-slate-500 shadow-[0_0_15px_rgba(100,116,139,0.3)]"
          }
        />
      </div>

      {/* 👑 FIXED: Playback URLs વાળો આખો સેક્શન અહીંથી હટાવી દીધો છે */}

      {/* Initialization Command Box */}
      <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl">
              <Terminal size={20} />
            </div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              runOnInit Command Box
            </h2>
          </div>
          <button
            onClick={() => handleCopy(runOnInit || "", "Initialization Command")}
            disabled={!runOnInit}
            className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium px-3 py-1.5 rounded-lg hover:bg-blue-500/10"
          >
            <Copy size={16} />
            Copy Command
          </button>
        </div>

        <pre className="text-xs md:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl overflow-x-auto text-slate-800 dark:text-slate-300 whitespace-pre-wrap font-mono break-all">
          {runOnInit || "# No runOnInit command configured for this stream"}
        </pre>
      </div>
    </div>
  );
};

export default MediaMtxStreamDetails;