"use client";

type Match = {
  jobTitle: string;
  company: string;
  matchScore: number;
  reason: string;
  improvements: string[];
};

type Props = {
  matches: Match[];
  loading?: boolean;
};

export default function JobMatches({
  matches,
  loading,
}: Props) {
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Job Matching Engine
        </h2>

        <p className="text-sm text-zinc-500 mt-1">
          AI-powered career fit analysis
        </p>
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="border border-zinc-900 bg-zinc-950 rounded-3xl p-10 text-center text-zinc-500">
          Analyzing job matches...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && matches.length === 0 && (
        <div className="border border-dashed border-zinc-800 rounded-3xl p-10 text-center text-zinc-600">
          No job matches yet — run AI analysis to get career recommendations
        </div>
      )}

      {/* RESULTS */}
      {!loading && matches.length > 0 && (
        <div className="space-y-4">

          {matches.map((job, i) => (
            <div
              key={i}
              className="
                relative overflow-hidden
                border border-zinc-900
                bg-zinc-950/70
                rounded-3xl
                p-6
                hover:border-zinc-700
                transition
              "
            >

              {/* BACKGROUND GLOW */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 blur-3xl rounded-full" />

              {/* TOP ROW */}
              <div className="relative flex items-start justify-between">

                <div>
                  <h3 className="text-lg font-semibold">
                    {job.jobTitle}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {job.company}
                  </p>
                </div>

                {/* SCORE BADGE */}
                <div
                  className={`
                    px-3 py-1 rounded-xl text-sm font-semibold
                    ${
                      job.matchScore >= 80
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : job.matchScore >= 60
                        ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }
                  `}
                >
                  {job.matchScore}%
                </div>
              </div>

              {/* PROGRESS BAR */}
              <div className="mt-4 h-2 bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all"
                  style={{ width: `${job.matchScore}%` }}
                />
              </div>

              {/* REASON */}
              <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                {job.reason}
              </p>

              {/* IMPROVEMENTS */}
              <div className="mt-4 flex flex-wrap gap-2">
                {job.improvements.map((imp, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-xl bg-black border border-zinc-800 text-zinc-400"
                  >
                    {imp}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
