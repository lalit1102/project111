"use client";

import { useEffect, useMemo } from "react";

import MainLayout from "@/src/srsserver/SRSserverDashboard/components/layout/MainLayout";

import StreamFilters from "@/src/srsserver/SRSserverDashboard/components/streams/StreamFilters";

import StreamsTable from "@/src/srsserver/SRSserverDashboard/components/streams/StreamsTable";

import Pagination from "@/src/common components/ui/Pagination";

import { useQuery } from "@tanstack/react-query";

import { getStreams } from "@/src/srsserver/SRSserverDashboard/services/srs/getStreams";

import { useStreamFilterStore } from "@/src/srsserver/SRSserverDashboard/store/streamFilterStore";

import { usePagination } from "@/src/srsserver/SRSserverDashboard/hooks/usepagination";

import { useServerStore } from "@/src/srsserver/SRSserverDashboard/store/serverStore";

import { Stream } from "@/src/srsserver/SRSserverDashboard/types/stream";

export default function StreamsPage() {
  const {
    servers,
    selectedServerIds,
  } = useServerStore();

  const selectedServers =
    useMemo(() => {
      return servers.filter(
        (server) =>
          selectedServerIds.includes(
            server.id
          )
      );
    }, [servers, selectedServerIds]);

  const {
    data: streams = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: [
      "streams",
      selectedServerIds,
    ],

    queryFn: () =>
      getStreams(
        selectedServers
      ),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,

    refetchOnWindowFocus: true,

    staleTime: 5000,
  });

  const {
    search,
    status,
    app,
  } = useStreamFilterStore();

  const uniqueApps =
    useMemo(() => {
      return [
        ...new Set(
          streams.map(
            (s: Stream) =>
              s.app
          )
        ),
      ];
    }, [streams]);

  const filteredStreams =
    useMemo(() => {
      return streams.filter(
        (stream: Stream) => {
          const matchesSearch =
            (
              stream.name ||
              ""
            )
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            (
              stream.app ||
              ""
            )
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchesStatus =
            status ===
            "all"
              ? true
              : status ===
                "active"
              ? stream.publish
                  ?.active
              : !stream
                  .publish
                  ?.active;

          const matchesApp =
            app ===
            "all"
              ? true
              : stream.app ===
                app;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesApp
          );
        }
      );
    }, [
      streams,
      search,
      status,
      app,
    ]);

  const {
    paginatedData,
    currentPage,
    totalPages,
    setCurrentPage,
  } = usePagination(
    filteredStreams,
    5
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    status,
    app,
    setCurrentPage,
  ]);

  return (
    <MainLayout>
      {/* HEADER */}

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">
          Live Streams
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Monitor all
          active streams
          across selected
          servers
        </p>

        <div className="mt-4 flex items-center gap-6 text-sm">
          <div>
            <span className="text-slate-500 dark:text-slate-400">
              Total Streams
            </span>

            <p className="text-xl font-semibold">
              {
                filteredStreams.length
              }
            </p>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400">
              Selected
              Servers
            </span>

            <p className="text-xl font-semibold">
              {
                selectedServers.length
              }
            </p>
          </div>
        </div>
      </div>

      {/* FILTERS */}

      <StreamFilters
        apps={uniqueApps}
      />

      {/* LOADING */}

      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-slate-500 dark:text-slate-400">
            Loading
            streams...
          </div>
        </div>
      )}

      {/* ERROR */}

      {error && (
        <div className="flex items-center justify-center py-20">
          <div className="text-red-500">
            Failed to load
            streams
          </div>
        </div>
      )}

      {/* EMPTY */}

      {!isLoading &&
        !error &&
        filteredStreams.length ===
          0 && (
          <div className="bg-white dark:bg-[#081028] border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center mt-6 shadow-sm">
            <h2 className="text-2xl font-bold">
              No Streams
              Found
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Try adjusting
              your filters
              or selecting
              another server
            </p>
          </div>
        )}

      {/* TABLE */}

      {!isLoading &&
        !error &&
        filteredStreams.length >
          0 && (
          <>
            <div className="mt-6">
              <StreamsTable
                streams={
                  paginatedData
                }
              />
            </div>

            <Pagination
              currentPage={
                currentPage
              }
              totalPages={
                totalPages
              }
              onPageChange={
                setCurrentPage
              }
            />
          </>
        )}
    </MainLayout>
  );
}