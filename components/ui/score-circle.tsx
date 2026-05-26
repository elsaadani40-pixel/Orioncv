"use client";

type Props = {
  score: number;
};

export default function ScoreCircle({ score }: Props) {
  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg height={120} width={120}>
        {/* background circle */}
        <circle
          stroke="#1f2937"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={60}
          cy={60}
        />

        {/* progress circle */}
        <circle
          stroke={score > 70 ? "#22c55e" : score > 40 ? "#facc15" : "#ef4444"}
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={60}
          cy={60}
        />
      </svg>

      <div className="text-xl font-bold mt-2">
        {score}/100
      </div>

      <div className="text-xs text-gray-400">
        ATS Score
      </div>
    </div>
  );
}
