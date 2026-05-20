"use client";
import SRSStream from "@/src/srsserver/SRSserverDashboard/pages/Stream";

import { usePlatformStore } from "@/src/stores/usePlatformStore";
import MediaMTXStream from "@/src/mediamtx/pages/MediaMTXStream";

export default function DashboardPage() {
  const { platform } = usePlatformStore();

  return (
    <>
      {platform === "srs" ? (
        <SRSStream />
      ) : (
        <MediaMTXStream />
      )}
      </>
  );
}