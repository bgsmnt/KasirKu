"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", sales: 4200000 },
  { day: "Tue", sales: 5100000 },
  { day: "Wed", sales: 6100000 },
  { day: "Thu", sales: 5700000 },
  { day: "Fri", sales: 7800000 },
  { day: "Sat", sales: 9100000 },
  { day: "Sun", sales: 12450000 },
];

export default function SalesChart() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">
        Penjualan Bulanan
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />

          <XAxis
            dataKey="day"
            stroke="#a1a1aa"
          />

          <YAxis
            stroke="#a1a1aa"
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}