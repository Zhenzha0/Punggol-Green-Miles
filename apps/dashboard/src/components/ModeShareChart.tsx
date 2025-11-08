"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";

import type { ModeShare } from "../data/mockAnalytics";

const COLORS = ["#14532D", "#1E824C", "#34A853", "#81C784"];

type Props = {
  data: ModeShare[];
};

export const ModeShareChart = ({ data }: Props) => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius="45%"
            outerRadius="80%"
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell key={entry.label} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              borderColor: "#DCF2EA",
              background: "rgba(255,255,255,0.9)",
            }}
            formatter={(value: number) => [`${value}%`, "Mode share"]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

