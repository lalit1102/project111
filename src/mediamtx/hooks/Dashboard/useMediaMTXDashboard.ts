"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { mediaMtxPathService } from "../../services/paths";
import { getRTMPConnections } from "../../services/getRTMPConnections";
import { MediaMTXPathsResponse, MediaMTXPath } from "../../types/mediamtx";
import { RTMPConnection } from "../../types/rtmp";
import { getProtocol } from "../../utils/getProtocol";
import { usePath } from "../api/usePath";

interface FormattedStream {
  id: string;
  name: string;
  ready: boolean;
  protocol: string;
  readers: number;
}

interface DashboardState {
  streams: FormattedStream[];
  connections: unknown[];
  totalStreams: number;
  activeStreams: number;
  totalReaders: number;
  serverStatus: "Online" | "Offline" | "Degraded" | "Loading";
  isLoading: boolean;
  isError: boolean;
  error?: string;
  refresh: () => void;
}

const POLLING_INTERVAL = 5000;

export function useMediaMTXDashboard(): DashboardState {
  const { data: paths = [], isLoading: isPathsLoading, isError: isPathsError, error: pathsErrorMsg } = usePath();

  const [cacheVersion, setCacheVersion] = useState(0);
  const pathDetailsCache = useRef<Map<string, MediaMTXPath>>(new Map());

  const [connectionsData, setConnectionsData] = useState<RTMPConnection[] | null>(null);
  const [connLoading, setConnLoading] = useState(true);
  const [connError, setConnError] = useState(false);

  const fetchConnections = useCallback(async (): Promise<void> => {
    setConnLoading(true);
    setConnError(false);

    try {
      const data = await getRTMPConnections();
      setConnectionsData(data?.items ?? null);
    } catch (error) {
      console.error(
        "[useMediaMTXDashboard] Fetch RTMP connections error:",
        error
      );
      setConnError(true);
      setConnectionsData(null);
    } finally {
      setConnLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConnections();
  }, [fetchConnections]);

  useEffect(() => {
    const intervalId = window.setInterval(fetchConnections, POLLING_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, [fetchConnections]);

  const streams: MediaMTXPath[] = paths;
  const connections = connectionsData ?? [];

  useEffect(() => {
    let canceled = false;

    const loadPathDetails = async (): Promise<void> => {
      for (const stream of streams) {
        if (pathDetailsCache.current.has(stream.name)) {
          continue;
        }

        try {
          const details = await mediaMtxPathService.getPathDetails(stream.name);
          pathDetailsCache.current.set(stream.name, details);
          if (!canceled) {
            setCacheVersion((current) => current + 1);
          }
        } catch (error) {
          console.warn(
            `[useMediaMTXDashboard] Failed to fetch details for path "${stream.name}":`,
            error
          );
        }
      }
    };

    if (streams.length > 0) {
      loadPathDetails();
    }

    return () => {
      canceled = true;
    };
  }, [streams]);

  const formattedStreams: FormattedStream[] = useMemo(
    () =>
      streams.map((stream: MediaMTXPath) => {
        const cachedDetails = pathDetailsCache.current.get(stream.name);
        const protocol = cachedDetails
          ? getProtocol(cachedDetails.source?.type ?? "UNKNOWN")
          : "UNKNOWN";

        return {
          id: stream.name,
          name: stream.name,
          ready: stream.ready,
          protocol,
          readers:
            pathDetailsCache.current.get(stream.name)?.readers?.length ?? 0,
        };
      }),
    [streams, cacheVersion]
  );

  const totalStreams = useMemo(() => formattedStreams.length, [formattedStreams]);
  const activeStreams = useMemo(
    () => formattedStreams.filter((stream) => stream.ready).length,
    [formattedStreams]
  );
  const totalReaders = useMemo(
    () =>
      formattedStreams.reduce((total, stream) => total + stream.readers, 0),
    [formattedStreams]
  );

  const serverStatus: DashboardState["serverStatus"] = useMemo(() => {
    if (isPathsLoading || connLoading) {
      return "Loading";
    }

    if (isPathsError || connError) {
      return "Offline";
    }

    if (streams.length === 0 && connections.length === 0) {
      return "Degraded";
    }

    return "Online";
  }, [isPathsLoading, connLoading, isPathsError, connError, streams.length, connections.length]);

  return {
    streams: formattedStreams,
    connections,
    totalStreams,
    activeStreams,
    totalReaders,
    serverStatus,
    isLoading: isPathsLoading || connLoading,
    isError: isPathsError || connError,
    error: pathsErrorMsg ?? (connError ? "Unable to load RTMP connections" : undefined),
    refresh: () => {}, // React Query handles refetching automatically
  };
}
