"use client";

import { useEffect, useState } from "react";

interface CpuPoint {
  time: string;

  cpu: number;
}

export default function useCpuHistory(
  cpuUsage: number
) {
  const [history, setHistory] = useState<
    CpuPoint[]
  >([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHistory((prev) => {
        const newPoint = {
          time: new Date().toLocaleTimeString(),
          cpu: cpuUsage,
        };

        const updated = [
          ...prev,
          newPoint,
        ];

        return updated.slice(-10);
      });
    }, 5000);

    return () =>
      clearInterval(interval);
  }, [cpuUsage]);

  return history;
}