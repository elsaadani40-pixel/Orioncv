"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export function MatchRadar({ match }: any) {
  const data = [
    { skill: "Tech", value: match?.tech || 0 },
    { skill: "Experience", value: match?.experience || 0 },
    { skill: "Projects", value: match?.projects || 0 },
    { skill: "Soft Skills", value: match?.soft || 0 },
  ];

  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 h-64">
      <h3 className="text-white mb-3 font-semibold">
        Job Match Radar
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="skill" />
          <Radar
            dataKey="value"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
