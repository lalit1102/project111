"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import SRSStreamDetails from "@/src/srsserver/SRSserverDashboard/pages/StreamDetails";
import { usePlatformStore } from "@/src/stores/usePlatformStore";
import MediaMtxStreamDetails from "@/src/mediamtx/pages/MediaMtxStreamDetails";
import { mediaMtxPathService } from "@/src/mediamtx/services/paths";
import { MediaMTXPath } from "@/src/mediamtx/types/mediamtx";

export default function StreamDetailsPage() {
  const { platform } = usePlatformStore();
  const params = useParams();
  
  const streamName = (params?.name || params?.id) as string;

  const [pathDetails, setPathDetails] = useState<MediaMTXPath | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (platform === "srs" || !streamName) return;

    let mounted = true;
    const fetchDetails = async () => {
      setIsLoading(true);
      setError(false);
      try {
        const details = await mediaMtxPathService.getPathDetails(streamName);
        if (mounted) {
          setPathDetails(details);
        }
      } catch (err) {
        console.error("[StreamDetailsPage] Failed to fetch path details:", err);
        if (mounted) setError(true);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      mounted = false;
    };
  }, [platform, streamName]);

  if (platform === "srs") {
    return <SRSStreamDetails />;
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">
          Loading stream details...
        </p>
      </div>
    );
  }

  if (error || !pathDetails) {
    return (
      <div className="p-6 m-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-center">
        <p className="text-sm text-red-400 font-medium">
          Stream "{streamName}" not found or MediaMTX server is offline.
        </p>
      </div>
    );
  }

  return (
    <MediaMtxStreamDetails 
      name={streamName}
      sourceType={pathDetails.source?.type || "UNKNOWN"}
      sourceReady={!!pathDetails.ready}
      readers={pathDetails.readers?.length || 0}
      runOnInit={pathDetails.conf?.runOnInit} 
    />
  );
}