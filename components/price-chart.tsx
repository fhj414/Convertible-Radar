"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export type PricePoint = {
  date: string;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  listingCount: number;
};

export function PriceChart({ data }: { data: PricePoint[] }) {
  return (
    <div className="surface h-[360px] rounded-lg p-4">
      <ResponsiveContainer height="100%" width="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis
            dataKey="date"
            minTickGap={24}
            stroke="#71717a"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            stroke="#71717a"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
            tickFormatter={(value) => `${value}万`}
            tickLine={false}
            width={52}
          />
          <Tooltip
            contentStyle={{
              background: "#151516",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 8,
              color: "#fff"
            }}
            formatter={(value, name) => {
              const label =
                name === "avgPrice"
                  ? "平均价"
                  : name === "minPrice"
                    ? "最低价"
                    : name === "maxPrice"
                      ? "最高价"
                      : "车源数";
              return [`${value}${name === "listingCount" ? " 台" : " 万"}`, label];
            }}
          />
          <Area
            dataKey="maxPrice"
            fill="rgba(199,164,91,0.08)"
            stroke="rgba(199,164,91,0.18)"
            type="monotone"
          />
          <Line dataKey="avgPrice" dot={false} stroke="#C7A45B" strokeWidth={3} type="monotone" />
          <Line dataKey="minPrice" dot={false} stroke="#71717a" strokeDasharray="4 4" type="monotone" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
