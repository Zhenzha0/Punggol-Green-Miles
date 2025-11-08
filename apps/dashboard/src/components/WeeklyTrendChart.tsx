"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = {
  week: string;
  value: number;
};

type Props = {
  data: Point[];
};

export const WeeklyTrendChart = ({ data }: Props) => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1C5F3A" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#84D6AB" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis dataKey="week" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              borderColor: "#DCF2EA",
              background: "rgba(255,255,255,0.9)",
            }}
            formatter={(value: number) => [`${value.toLocaleString()} GM`, "Green Miles"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#1C5F3A"
            fill="url(#colorPrimary)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

