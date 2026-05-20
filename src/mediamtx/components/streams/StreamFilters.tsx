"use client";

import { Search } from "lucide-react";
import { useStreamFilterStore } from "@/src/mediamtx/store/streamFilterStore";

export default function StreamFilters() {
  const { search, app, setSearch, setApp } = useStreamFilterStore();

  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 md:p-5 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* SEARCH */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <Search size={18} className="text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search streams..."
            className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        {/* APP FILTER */}
        <select
          value={app}
          onChange={(e) =>
            setApp(e.target.value as "all" | "rtmp" | "srt")
          }
          className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm outline-none text-slate-900 dark:text-white"
        >
          <option value="all">All Apps</option>
          <option value="rtmp">RTMP</option>
          <option value="srt">SRT</option>
        </select>

      </div>
    </div>
  );
}