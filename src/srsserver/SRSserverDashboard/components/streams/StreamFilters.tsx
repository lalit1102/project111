"use client";

import { Search } from "lucide-react";

import { useStreamFilterStore } from "@/src/srsserver/SRSserverDashboard/store/streamFilterStore";

interface Props {
  apps: string[];
}

export default function StreamFilters({
  apps,
}: Props) {
  const {
    search,
    setSearch,
    status,
    setStatus,
    app,
    setApp,
  } = useStreamFilterStore();

  return (
    <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 md:p-5 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* SEARCH */}
        <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 flex items-center gap-3">
          <Search
            size={18}
            className="text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search streams..."
            className="bg-transparent outline-none w-full text-sm placeholder:text-slate-400"
          />
        </div>

        {/* STATUS */}
        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 outline-none text-sm"
        >
          <option value="all">
            All Status
          </option>

          <option value="active">
            Active
          </option>

          <option value="inactive">
            Inactive
          </option>
        </select>

        {/* APP */}
        <select
          value={app}
          onChange={(e) =>
            setApp(e.target.value)
          }
          className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 outline-none text-sm"
        >
          <option value="all">
            All Apps
          </option>

          {apps.map((appName) => (
            <option
              key={appName}
              value={appName}
            >
              {appName}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}