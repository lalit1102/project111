"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: {
    time: string;
    clients: number;
  }[];
}

export default function ClientCountChart({
  data,
}: Props) {
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081028] p-4 md:p-6 transition-colors">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold">
          Client Count
        </h2>

        <p className="mt-1 text-sm md:text-base text-slate-500 dark:text-slate-400">
          Real-time connected clients
        </p>
      </div>

      <div className="w-full min-w-0 overflow-hidden">
        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
            />

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: "16px",
                color: "#ffffff",
              }}
            />

            <Line
              type="monotone"
              dataKey="clients"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={false}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}