"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function SkillsChart({ skills }: any) {
  const data = skills?.map((s: any) => ({
    name: s.name,
    level: s.level || 0,
  }));

  return (
    <div className="w-full h-64 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
      <h3 className="text-white mb-3 font-semibold">
        Skills Overview
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#888" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="level" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
