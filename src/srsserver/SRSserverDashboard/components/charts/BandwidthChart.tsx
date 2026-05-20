"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

import { formatBytes } from "@/src/srsserver/SRSserverDashboard/utils/formatBytes";

interface Props {
  data: {
    time: string;

    inbound: number;

    outbound: number;
  }[];
}

export default function BandwidthChart({
  data,
}: Props) {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Network Traffic
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Live inbound and outbound traffic
        </p>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="time" />

            <YAxis
              tickFormatter={(value) =>
                formatBytes(value)
              }
            />

           <Tooltip
  formatter={(value) =>
    formatBytes(Number(value))
  }
/>

            <Legend />

            <Line
              type="monotone"
              dataKey="inbound"
              strokeWidth={2}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="outbound"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}