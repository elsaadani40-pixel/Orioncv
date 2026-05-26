export default function DashboardHeader() {
  return (
    <div className="mb-10">

      <div
        className="
          inline-flex items-center
          gap-2
          px-3 py-1
          rounded-full
          border border-zinc-800
          bg-zinc-950
          text-xs text-zinc-400
          mb-4
        "
      >
        <div
          className="
            w-2 h-2 rounded-full
            bg-green-500
          "
        />

        Orion AI Active
      </div>

      <h1
        className="
          text-4xl md:text-5xl
          font-bold tracking-tight
        "
      >
        Resume Intelligence
      </h1>

      <p
        className="
          text-zinc-500
          mt-3
          max-w-2xl
        "
      >
        AI-powered resume analysis,
        ATS optimization, and career
        intelligence system.
      </p>

    </div>
  );
}
