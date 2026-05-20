"use client";
import SRSDashboard from "@/src/srsserver/SRSserverDashboard/pages/Dashboard";
import MediaMTXDashboard from "@/src/mediamtx/pages/MediaMTXDashboard";
import { usePlatformStore } from "@/src/stores/usePlatformStore";

export default function DashboardPage() {
  const { platform } = usePlatformStore();

  return (
    <>
      {platform === "srs" ? (
        <SRSDashboard />
      ) : (
        <MediaMTXDashboard />
      )}
      </>
  );
}