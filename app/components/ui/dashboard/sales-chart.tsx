"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { day: "Sen", sales: 4200000 },
  { day: "Sel", sales: 5100000 },
  { day: "Rab", sales: 6100000 },
  { day: "Kam", sales: 5700000 },
  { day: "Jum", sales: 7800000 },
  { day: "Sab", sales: 9100000 },
  { day: "Min", sales: 12450000 },
];

export default function SalesChart() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">
        Penjualan Mingguan
      </h2>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              stroke="#27272a"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="day"
              stroke="#a1a1aa"
            />

            <YAxis
              stroke="#a1a1aa"
              tickFormatter={(value) => `${value / 1000000}JT`}
            />

            <Tooltip
              formatter={(value) => {
                if (typeof value === "number") {
                  return `Rp ${value.toLocaleString("id-ID")}`;
                }

                if (Array.isArray(value) && typeof value[0] === "number") {
                  return `Rp ${value[0].toLocaleString("id-ID")}`;
                }

                return "";
              }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}