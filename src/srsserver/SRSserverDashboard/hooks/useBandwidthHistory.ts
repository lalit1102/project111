"use client";

import { useEffect, useState } from "react";

interface BandwidthPoint {
  time: string;
  inbound: number;
  outbound: number;
}

export default function useBandwidthHistory(
  inbound: number,
  outbound: number
) {
  const [history, setHistory] =
    useState<BandwidthPoint[]>([
      {
        time: new Date().toLocaleTimeString(),
        inbound,
        outbound,
      },
    ]);

  useEffect(() => {
    setHistory((prev) => {
      const newPoint = {
        time: new Date().toLocaleTimeString(),
        inbound,
        outbound,
      };

      const updated = [
        ...prev,
        newPoint,
      ];

      return updated.slice(-10);
    });
  }, [inbound, outbound]);

  return history;
}