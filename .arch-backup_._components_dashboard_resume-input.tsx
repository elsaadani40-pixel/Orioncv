"use client";

type Props = {
  resume: string;
  loading: boolean;
  error: string;
  onChange: (
    value: string
  ) => void;
  onAnalyze: () => void;
};

export default function ResumeInput({
  resume,
  loading,
  error,
  onChange,
  onAnalyze,
}: Props) {
  const characterCount =
    resume.length;

  const wordCount =
    resume.trim().length > 0
      ? resume.trim().split(/\s+/).length
      : 0;

  return (
    <section
      className="
        relative overflow-hidden
        border border-zinc-900
        bg-zinc-950/70
        backdrop-blur-2xl
        rounded-[28px]
        p-6 md:p-8
        shadow-2xl
      "
    >

      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute top-0 right-0
          w-72 h-72
          bg-white/5
          blur-3xl
          rounded-full
          pointer-events-none
        "
      />

      {/* HEADER */}
      <div
        className="
          relative z-10
          flex flex-col
          md:flex-row
          md:items-center
          md:justify-between
          gap-4
          mb-6
        "
      >

        <div>
          <div
            className="
              inline-flex items-center
              gap-2
              px-3 py-1
              rounded-full
              border border-zinc-800
              bg-black/40
              text-xs text-zinc-400
              mb-3
            "
          >
            <div
              className="
                w-2 h-2 rounded-full
                bg-green-500 animate-pulse
              "
            />

            Orion AI Active
          </div>

          <h2
            className="
              text-2xl md:text-3xl
              font-bold tracking-tight
            "
          >
            Resume Intelligence
          </h2>

          <p
            className="
              text-zinc-500
              text-sm
              mt-2
              max-w-xl
            "
          >
            Analyze your resume using
            AI-powered ATS scoring,
            keyword optimization,
            and professional rewriting.
          </p>
        </div>

        {/* STATUS PANEL */}
        <div
          className="
            flex flex-col
            gap-3
            min-w-[220px]
          "
        >
          <div
            className="
              border border-zinc-800
              bg-black/40
              rounded-2xl
              p-4
            "
          >
            <p
              className="
                text-xs text-zinc-500
              "
            >
              Resume Metrics
            </p>

            <div
              className="
                flex items-center
                justify-between
                mt-3
              "
            >
              <div>
                <p
                  className="
                    text-lg font-bold
                  "
                >
                  {wordCount}
                </p>

                <p
                  className="
                    text-xs text-zinc-600
                  "
                >
                  Words
                </p>
              </div>

              <div>
                <p
                  className="
                    text-lg font-bold
                  "
                >
                  {characterCount}
                </p>

                <p
                  className="
                    text-xs text-zinc-600
                  "
                >
                  Characters
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* TOOLBAR */}
      <div
        className="
          relative z-10
          flex flex-wrap
          items-center
          gap-3
          mb-4
        "
      >

        <div
          className="
            px-3 py-1.5
            rounded-xl
            border border-zinc-800
            bg-black/40
            text-xs text-zinc-400
          "
        >
          ATS Optimization
        </div>

        <div
          className="
            px-3 py-1.5
            rounded-xl
            border border-zinc-800
            bg-black/40
            text-xs text-zinc-400
          "
        >
          AI Rewriting
        </div>

        <div
          className="
            px-3 py-1.5
            rounded-xl
            border border-zinc-800
            bg-black/40
            text-xs text-zinc-400
          "
        >
          Keyword Detection
        </div>

      </div>

      {/* TEXTAREA */}
      <div className="relative z-10">
        <textarea
          value={resume}
          onChange={(e) =>
            onChange(e.target.value)
          }
          placeholder="Paste your resume here..."
          className="
            w-full h-[420px]
            bg-black/80
            border border-zinc-800
            rounded-[24px]
            p-6
            text-sm
            leading-relaxed
            outline-none
            transition-all
            resize-none

            focus:border-zinc-600
            focus:ring-1
            focus:ring-zinc-700
          "
        />
      </div>

      {/* FOOTER */}
      <div
        className="
          relative z-10
          mt-5
          flex flex-col
          md:flex-row
          md:items-center
          md:justify-between
          gap-4
        "
      >

        <div>
          <p
            className="
              text-xs text-zinc-500
            "
          >
            Orion AI Resume Engine v1
          </p>

          <p
            className="
              text-xs text-zinc-700
              mt-1
            "
          >
            Enterprise-grade ATS
            intelligence system
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            className="
              px-4 py-3
              rounded-2xl
              border border-zinc-800
              bg-black/40
              text-sm text-zinc-300
              hover:bg-zinc-900
              transition
            "
          >
            Upload File
          </button>

          <button
            onClick={onAnalyze}
            disabled={loading}
            className="
              px-6 py-3
              rounded-2xl
              bg-white
              text-black
              text-sm font-semibold
              hover:bg-zinc-200
              transition
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {loading
              ? "Analyzing Resume..."
              : "Analyze Resume"}
          </button>

        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div
          className="
            relative z-10
            mt-5
            border border-red-900
            bg-red-950/30
            rounded-2xl
            p-4
            text-sm text-red-300
          "
        >
          {error}
        </div>
      )}
    </section>
  );
}
