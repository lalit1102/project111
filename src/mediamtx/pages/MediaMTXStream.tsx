"use client";

import { useEffect, useMemo } from "react";

import StreamFilters from "@/src/mediamtx/components/streams/StreamFilters";
import StreamsTable from "@/src/mediamtx/components/streams/MediaMTXStreamsTable";
import Pagination from "@/src/common components/ui/Pagination";

import { useMediaMTXDashboard } from "@/src/mediamtx/hooks/Dashboard/useMediaMTXDashboard";
import { useStreamFilterStore } from "@/src/mediamtx/store/streamFilterStore";
import { usePagination } from "@/src/mediamtx/hooks/derived/usePagination";

import type { MediaMTXStream } from "@/src/mediamtx/components/streams/MediaMTXStreamsTable";
import CreateStream from "@/src/mediamtx/components/streams/CreateStream";

type StreamLike = {
  id: string;
  name: string;
  protocol?: string;
  ready?: boolean;
  sourceReady?: boolean;
  readers?: number;
};

export default function MediaMTXStreamsPage() {
  const { streams: rawStreams, isLoading } = useMediaMTXDashboard();

  // Use rawStreams directly (already formatted by the dashboard hook)
  const streams: StreamLike[] = useMemo(() => rawStreams, [rawStreams]);

  const { search, app } = useStreamFilterStore();

  const filteredStreams = useMemo(() => {
    const q = search.trim().toLowerCase();

    return streams.filter((stream) => {
      const name = stream.name ?? stream.id ?? "";
      const matchesSearch = q === "" ? true : name.toLowerCase().includes(q);

      const matchesApp =
        app === "all"
          ? true
          : app === "rtmp"
          ? (stream.protocol ?? "").toLowerCase() === "rtmp"
          : (stream.protocol ?? "").toLowerCase() === "srt";

      return matchesSearch && matchesApp;
    });
  }, [streams, search, app]);

  // PAGINATION
  const { paginatedData, currentPage, totalPages, setCurrentPage } =
    usePagination(filteredStreams, 5);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, app, setCurrentPage]);

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl md:text-4xl font-bold">MediaMTX Streams</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Monitor live MediaMTX paths in real time
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6 text-sm">
          <div>
            <span className="text-slate-500">Total Streams</span>
            <p className="text-xl font-semibold">{filteredStreams.length}</p>
          </div>
        </div>

        <CreateStream />
      </div>

      <StreamFilters />

      {isLoading && (
        <div className="flex items-center justify-center py-20 text-slate-500">
          Loading streams...
        </div>
      )}

      {!isLoading && filteredStreams.length === 0 && (
        <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center mt-6">
          <h2 className="text-2xl font-bold">No Streams Found</h2>
          <p className="text-slate-500 mt-2">No active MediaMTX paths available</p>
        </div>
      )}

      {!isLoading && filteredStreams.length > 0 && (
        <>
          <div className="mt-6">
            <StreamsTable streams={paginatedData as MediaMTXStream[]} />
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </>
      )}
    </div>
  );
}