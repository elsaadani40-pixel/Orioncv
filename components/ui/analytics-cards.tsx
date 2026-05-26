"use client";

import { useMemo } from "react";

type Props = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
};

function Card({
  title,
  value,
  subtitle,
  color,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  color: string;
}) {
  return (
    <div
      className="
      relative overflow-hidden
      bg-gradient-to-b from-black to-zinc-950
      border border-zinc-800
      rounded-2xl p-5
      hover:border-zinc-600
      transition-all duration-300
    "
    >
      <p className="text-xs text-zinc-500">{title}</p>

      <h2 className={`text-3xl font-bold mt-2 ${color}`}>
        {value}
      </h2>

      {subtitle && (
        <p className="text-xs text-zinc-600 mt-2">
          {subtitle}
        </p>
      )}

      {/* glow effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-gradient-to-r from-transparent via-white to-transparent blur-2xl" />
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const stroke = 6;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const progress = useMemo(() => {
    return circumference - (score / 100) * circumference;
  }, [score, circumference]);

  return (
    <div className="flex items-center justify-center flex-col">
      <svg width="120" height="120">
        <circle
          stroke="#1f1f1f"
          fill="transparent"
          strokeWidth={stroke}
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          stroke="#22c55e"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          strokeLinecap="round"
          r={radius}
          cx="60"
          cy="60"
        />
      </svg>

      <p className="text-2xl font-bold -mt-20">
        {score}
      </p>
      <p className="text-xs text-zinc-500 mt-1">
        ATS Score
      </p>
    </div>
  );
}

export default function AnalyticsCards({
  score,
  strengths,
  weaknesses,
  missingKeywords,
}: Props) {
  return (
    <div className="mt-8 space-y-6">

      {/* TOP SCORE */}
      <div className="flex justify-center">
        <div className="bg-black border border-zinc-800 rounded-2xl p-6 w-full md:w-1/3">
          <ScoreRing score={score} />
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <Card
          title="Strengths"
          value={strengths.length}
          subtitle="Positive signals detected"
          color="text-blue-400"
        />

        <Card
          title="Weaknesses"
          value={weaknesses.length}
          subtitle="Needs improvement"
          color="text-red-400"
        />

        <Card
          title="Missing Keywords"
          value={missingKeywords.length}
          subtitle="ATS optimization gaps"
          color="text-yellow-400"
        />
      </div>

      {/* KEYWORDS PREVIEW */}
      <div className="bg-black border border-zinc-800 rounded-2xl p-5">
        <p className="text-xs text-zinc-500 mb-3">
          Detected Keywords
        </p>

        <div className="flex flex-wrap gap-2">
          {missingKeywords.slice(0, 8).map((k, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400"
            >
              {k}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
