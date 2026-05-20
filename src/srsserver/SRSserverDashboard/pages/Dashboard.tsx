"use client";

import { useMemo } from "react";

import MainLayout from "@/src/srsserver/SRSserverDashboard/components/layout/MainLayout";

import MetricCard from "@/src/srsserver/SRSserverDashboard/components/dashboard/MetricCard";

import { useQuery } from "@tanstack/react-query";

import { getSummaries } from "@/src/srsserver/SRSserverDashboard/services/srs/getSummaries";

import { getServerStats } from "@/src/srsserver/SRSserverDashboard/services/srs/getServerStats";

import { getStreams } from "@/src/srsserver/SRSserverDashboard/services/srs/getStreams";

import { getClients } from "@/src/srsserver/SRSserverDashboard/services/srs/getClients";

import { formatBytes } from "@/src/srsserver/SRSserverDashboard/utils/formatBytes";

import { formatDuration } from "@/src/srsserver/SRSserverDashboard/utils/formatDuration";

import ServerStatsTable from "@/src/srsserver/SRSserverDashboard/components/dashboard/ServerStatsTable";

import useCpuHistory from "@/src/srsserver/SRSserverDashboard/hooks/useCpuHistory";

import CpuUsageChart from "@/src/srsserver/SRSserverDashboard/components/charts/CpuUsageChart";

import useBandwidthHistory from "@/src/srsserver/SRSserverDashboard/hooks/useBandwidthHistory";

import BandwidthChart from "@/src/srsserver/SRSserverDashboard/components/charts/BandwidthChart";

import ClientCountChart from "@/src/srsserver/SRSserverDashboard/components/charts/ClientCountChart";

import useClientCountHistory from "@/src/srsserver/SRSserverDashboard/hooks/useClientCountHistory";

import { useServerStore } from "@/src/srsserver/SRSserverDashboard/store/serverStore";

export default function DashboardPage() {
  const { servers, selectedServerIds } =
    useServerStore();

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
    data: summaries = [],
  } = useQuery({
    queryKey: [
      "summaries",
      selectedServerIds.join(","),
    ],

    queryFn: () =>
      getSummaries(
        selectedServers
      ),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,
  });

  const {
    data: serverStats = [],
  } = useQuery({
    queryKey: [
      "server-stats",
      selectedServerIds.join(","),
    ],

    queryFn: () =>
      getServerStats(
        selectedServers
      ),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,
  });

  const {
    data: streams = [],
  } = useQuery({
    queryKey: [
      "streams",
      selectedServerIds.join(","),
    ],

    queryFn: () =>
      getStreams(
        selectedServers
      ),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,
  });

  const {
    data: clients = [],
  } = useQuery({
    queryKey: [
      "clients",
      selectedServerIds.join(","),
    ],

    queryFn: () =>
      getClients(
        selectedServers
      ),

    enabled:
      selectedServers.length > 0,

    refetchInterval: 5000,
  });

  const cpuUsage =
    serverStats.length > 0
      ? serverStats.reduce(
          (
            acc: number,
            stat: any
          ) =>
            acc +
            (stat?.data?.percent ||
              0),
          0
        ) / serverStats.length
      : 0;

  const ramUsage =
    summaries.length > 0
      ? summaries.reduce(
          (
            acc: number,
            summary: any
          ) =>
            acc +
            (summary?.data?.system
              ?.mem_ram_percent ||
              0),
          0
        ) / summaries.length
      : 0;

  const uptime =
    summaries[0]?.data?.system
      ?.uptime || 0;

  const srsUptime =
    summaries[0]?.data?.self
      ?.srs_uptime || 0;

  const totalInbound =
    summaries.reduce(
      (
        acc: number,
        summary: any
      ) =>
        acc +
        (summary?.data?.system
          ?.net_recvi_bytes || 0),
      0
    );

  const totalOutbound =
    summaries.reduce(
      (
        acc: number,
        summary: any
      ) =>
        acc +
        (summary?.data?.system
          ?.net_sendi_bytes || 0),
      0
    );

  const activeConnections =
    summaries.reduce(
      (
        acc: number,
        summary: any
      ) =>
        acc +
        (summary?.data?.system
          ?.conn_srs || 0),
      0
    );

  const cpuHistory =
    useCpuHistory(cpuUsage);

  const bandwidthHistory =
    useBandwidthHistory(
      totalInbound,
      totalOutbound
    );

  const clientHistory =
    useClientCountHistory(
      clients.length
    );

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Summary Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <MetricCard
            title="Total Streams"
            value={streams.length}
          />

          <MetricCard
            title="Total Clients"
            value={clients.length}
          />

          <MetricCard
            title="CPU Usage"
            value={`${cpuUsage.toFixed(
              2
            )}%`}
          />

          <MetricCard
            title="RAM Usage"
            value={`${ramUsage.toFixed(
              2
            )}%`}
          />
        </div>

        {/* System Overview */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <MetricCard
            title="System Uptime"
            value={formatDuration(
              uptime
            )}
          />

          <MetricCard
            title="SRS Uptime"
            value={formatDuration(
              srsUptime
            )}
          />

          <MetricCard
            title="Inbound Traffic"
            value={formatBytes(
              totalInbound
            )}
          />

          <MetricCard
            title="Outbound Traffic"
            value={formatBytes(
              totalOutbound
            )}
          />
        </div>

        {/* Connections */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <MetricCard
            title="Active Connections"
            value={
              activeConnections
            }
          />
        </div>

        <ServerStatsTable
          serverName={`${selectedServers.length} Selected Servers`}
          streams={streams.length}
          clients={clients.length}
          cpuUsage={cpuUsage}
          ramUsage={ramUsage}
          activeConnections={
            activeConnections
          }
          inboundTraffic={
            totalInbound
          }
          outboundTraffic={
            totalOutbound
          }
          uptime={uptime}
          online={true}
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <CpuUsageChart
            data={cpuHistory}
          />

          <BandwidthChart
            data={
              bandwidthHistory
            }
          />
        </div>

        <ClientCountChart
          data={clientHistory}
        />
      </div>
    </MainLayout>
  );
}