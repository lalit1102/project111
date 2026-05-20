"use client";

import { useEffect, useState } from "react";

interface ClientPoint {
  time: string;
  clients: number;
}

export default function useClientCountHistory(
  clientCount: number
) {
  const [history, setHistory] = useState<
    ClientPoint[]
  >([]);

  useEffect(() => {
    const point = {
      time: new Date().toLocaleTimeString(),
      clients: clientCount,
    };

    setHistory((prev) => {
      const updated = [...prev, point];

      if (updated.length > 12) {
        return updated.slice(updated.length - 12);
      }

      return updated;
    });
  }, [clientCount]);

  return history;
}