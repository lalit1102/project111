"use client";

import { RefreshCw } from "lucide-react";
import MetricCard from "./MetricCard";
import { useMediaMTXDashboard } from "../../hooks/Dashboard/useMediaMTXDashboard";

export default function MediaMTXDashboard() {
  const {
    streams,
    totalStreams,
    activeStreams,
    totalReaders,
    isLoading,
    error,
    refresh,
  } = useMediaMTXDashboard();

  const hasStreams = streams.length > 0;
  const remoteSources = new Set(streams.map((stream) => stream.protocol)).size;

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            MediaMTX Live Monitor
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Streaming overview
          </h1>
        </div>

        <button
          type="button"
          onClick={refresh}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <div className="h-4 w-3/5 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
                <div className="mt-6 h-12 w-2/3 rounded-2xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                <div className="mt-4 h-4 w-1/2 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="space-y-3 p-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between gap-4">
                  <div className="h-4 w-1/3 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
                  <div className="h-4 w-1/4 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-5 text-sm text-red-900 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">Live monitor failed to load</p>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">
                    {error}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={refresh}
                  className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
            <MetricCard
              title="Created Streams"
              value={totalStreams}
              subtitle="All configured streams"
            />
            <MetricCard
              title="Live Streams"
              value={activeStreams}
              subtitle="Currently available"
            />
            <MetricCard
              title="Total Readers"
              value={totalReaders}
              subtitle="Active viewer connections"
            />
            <MetricCard
              title="Remote Sources"
              value={remoteSources}
              subtitle="Source endpoints tracked"
            />
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <table className="min-w-full border-separate border-spacing-0 text-left">
              <thead>
                <tr className="bg-slate-50 text-sm uppercase tracking-[0.15em] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <th className="px-6 py-4">Stream name</th>
                  <th className="px-6 py-4">Source type</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Readers</th>
                </tr>
              </thead>
              <tbody>
                {streams.map((stream) => (
                  <tr key={stream.id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">
                      {stream.name}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {stream.protocol}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                          stream.ready
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {stream.ready ? "Live" : "Idle"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">
                      {stream.readers}
                    </td>
                  </tr>
                ))}
                {!hasStreams && (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                      No streams available yet. Refresh to retry.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
