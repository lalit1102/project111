"use client";

import MetricCard from "@/src/mediamtx/components/dashboard/MetricCard";
import {
  Radio,
  Activity,
  Users,
  ArrowUpDown
} from "lucide-react";

import { useMediaMTXDashboard } from "@/src/mediamtx/hooks/Dashboard/useMediaMTXDashboard";

export default function MediaMTXDashboard() {
  const {
    streams,
    totalStreams,
    activeStreams,
    totalReaders,
  } = useMediaMTXDashboard();

  // remoteSources is currently not explicitly provided by the hook, 
  // defaulting to a calculated metric or 0 for UI completeness.
  const remoteSources = streams.filter(s => s.protocol && s.protocol !== "UNKNOWN").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      <MetricCard
        title="Created Streams"
        value={totalStreams}
        subtitle="All created streams"
        icon={<Radio size={20} />}
        iconClassName="bg-blue-500/10 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
      />

      <MetricCard
        title="Live Streams"
        value={activeStreams}
        subtitle="Streams currently broadcasting"
        icon={<Activity size={20} />}
        iconClassName="bg-green-500/10 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
      />

      <MetricCard
        title="Total Readers"
        value={totalReaders}
        subtitle="Active viewers watching"
        icon={<Users size={20} />}
        iconClassName="bg-purple-500/10 text-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
      />

      <MetricCard
        title="Remote Sources"
        value={remoteSources}
        subtitle="Pulled remote streams"
        icon={<ArrowUpDown size={20} />}
        iconClassName="bg-orange-500/10 text-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.3)]"
      />

    </div>
  );
}