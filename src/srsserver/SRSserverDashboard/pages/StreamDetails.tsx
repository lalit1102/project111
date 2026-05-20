"use client";

import MainLayout from "@/src/srsserver/SRSserverDashboard/components/layout/MainLayout";

import { useParams } from "next/navigation";

import { useMemo } from "react";

import { useQuery } from "@tanstack/react-query";

import { getStreams } from "@/src/srsserver/SRSserverDashboard/services/srs/getStreams";

import { getClients } from "@/src/srsserver/SRSserverDashboard/services/srs/getClients";

import StreamStatCard from "@/src/srsserver/SRSserverDashboard/components/streams/StreamStatCard";

import ConnectedClientsTable from "@/src/srsserver/SRSserverDashboard/components/streams/ConnectedClientsTable";

import PublisherDetails from "@/src/srsserver/SRSserverDashboard/components/streams/PublisherDetails";

import BandwidthChart from "@/src/srsserver/SRSserverDashboard/components/charts/BandwidthChart";

import ClientCountChart from "@/src/srsserver/SRSserverDashboard/components/charts/ClientCountChart";

import { formatBytes } from "@/src/srsserver/SRSserverDashboard/utils/formatBytes";

import useBandwidthHistory from "@/src/srsserver/SRSserverDashboard/hooks/useBandwidthHistory";

import useClientCountHistory from "@/src/srsserver/SRSserverDashboard/hooks/useClientCountHistory";

import { Client } from "@/src/srsserver/SRSserverDashboard/types/client";

import { Stream } from "@/src/srsserver/SRSserverDashboard/types/stream";

import { useServerStore } from "@/src/srsserver/SRSserverDashboard/store/serverStore";

export default function StreamDetailPage() {
  const params = useParams();

  const streamId = params.id as string;

  const { servers, selectedServerIds } =
    useServerStore();

  const selectedServers = useMemo(() => {
    return servers.filter((server) =>
      selectedServerIds.includes(server.id)
    );
  }, [servers, selectedServerIds]);

  const {
    data: streams = [],
    isLoading,
  } = useQuery({
    queryKey: [
      "streams",
      selectedServerIds,
    ],

    queryFn: () =>
      getStreams(selectedServers),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,

    refetchOnWindowFocus: true,

    staleTime: 0,
  });

  const {
    data: clients = [],
  } = useQuery({
    queryKey: [
      "clients",
      selectedServerIds,
    ],

    queryFn: () =>
      getClients(selectedServers),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,

    refetchOnWindowFocus: true,

    staleTime: 0,
  });

  const stream = streams.find(
    (s: Stream) =>
      `${s.serverId}-${s.id}` ===
      streamId
  );

  const streamClients =
    clients.filter(
      (client: Client) => {
        if (!stream?.name) {
          return false;
        }

        return client.url?.includes(
          stream.name
        );
      }
    ) || [];

  const publisherClient =
    streamClients.find(
      (client: Client) =>
        client.publish ||
        client.type?.includes(
          "publish"
        )
    );

  const publisherId =
    publisherClient?.id ||
    "Unknown";

  const publisherIp =
    publisherClient?.ip ||
    "Unknown";

  const publishTime =
    publisherClient?.alive
      ? new Date(
          Date.now() -
            publisherClient.alive *
              1000
        ).toLocaleString()
      : "Unknown";

  const recvValue =
    Number(
      stream?.kbps?.recv_30s
    ) || 0;

  const sendValue =
    Number(
      stream?.kbps?.send_30s
    ) || 0;

  const chartData =
    useBandwidthHistory(
      recvValue,
      sendValue
    );

  const clientHistory =
    useClientCountHistory(
      stream?.clients || 0
    );

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-slate-500 dark:text-slate-400">
            Loading stream
            details...
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!stream) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-red-500">
            Stream not found
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Header */}

      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="break-all text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            {stream.name}
          </h1>

          <span
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              stream.publish?.active
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {stream.publish?.active
              ? "LIVE"
              : "OFFLINE"}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span>
            Server:{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              {
                stream.serverName
              }
            </span>
          </span>

          <span>
            App:{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              {stream.app}
            </span>
          </span>
        </div>
      </div>

      {/* Top Stats */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StreamStatCard
          title="Status"
          value={
            stream.publish?.active
              ? "LIVE"
              : "OFFLINE"
          }
          subtitle="Current stream state"
        />

        <StreamStatCard
          title="Resolution"
          value={`${stream.video?.width || 0} × ${
            stream.video?.height || 0
          }`}
          subtitle="Video dimensions"
        />

        <StreamStatCard
          title="Video Codec"
          value={
            stream.video?.codec ||
            "Unknown"
          }
          subtitle={`FPS: ${
            stream.frames || 0
          }`}
        />

        <StreamStatCard
          title="Audio Codec"
          value={
            stream.audio?.codec ||
            "Unknown"
          }
          subtitle={`Sample Rate: ${
            stream.audio
              ?.sample_rate || 0
          }`}
        />
      </div>

      {/* Second Stats */}

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StreamStatCard
          title="Publish Status"
          value={
            stream.publish?.active
              ? "Publishing"
              : "Stopped"
          }
          subtitle="Publisher state"
        />

        <StreamStatCard
          title="Recv Bytes"
          value={formatBytes(
            stream.recv_bytes || 0
          )}
        />

        <StreamStatCard
          title="Clients"
          value={stream.clients}
        />

       <StreamStatCard
  title="Server"
  value={
    stream.serverName ||
    "Unknown"
  }
  subtitle="Connected server"
/>
      </div>

      {/* Charts */}

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <BandwidthChart
          data={chartData}
        />

        <ClientCountChart
          data={clientHistory}
        />
      </div>

      {/* Publisher */}

      <div className="mt-6">
        <PublisherDetails
          publisherId={
            publisherId
          }
          ipAddress={
            publisherIp
          }
          publishStatus={
            publisherClient
              ? "Publishing"
              : "Offline"
          }
          publishTime={
            publishTime
          }
        />
      </div>

      {/* Stream Info */}

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#081028]">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Stream Information
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Stream URL
            </p>

            <p className="mt-2 break-all font-medium text-cyan-500 dark:text-cyan-400">
              {stream.url ||
                "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              App Name
            </p>

            <p className="mt-2 font-medium text-slate-900 dark:text-white">
              {stream.app}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Video Codec
            </p>

            <p className="mt-2 font-medium text-slate-900 dark:text-white">
              {stream.video
                ?.codec ||
                "Unknown"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Audio Codec
            </p>

            <p className="mt-2 font-medium text-slate-900 dark:text-white">
              {stream.audio
                ?.codec ||
                "Unknown"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Server Name
            </p>

            <p className="mt-2 font-medium text-slate-900 dark:text-white">
              {
                stream.serverName
              }
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Stream ID
            </p>

            <p className="mt-2 break-all font-medium text-slate-900 dark:text-white">
              {stream.id}
            </p>
          </div>
        </div>
      </div>

      {/* Clients Table */}

      <div className="mt-6">
        <ConnectedClientsTable
          clients={
            streamClients
          }
        />
      </div>
    </MainLayout>
  );
}