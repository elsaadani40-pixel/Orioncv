export function CareerTimeline({ roadmap }: any) {
  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
      <h3 className="text-white mb-3 font-semibold">
        Career Roadmap
      </h3>

      <div className="space-y-4">
        {roadmap?.map((step: any, i: number) => (
          <div key={i} className="border-l-2 border-blue-500 pl-3">
            <p className="text-white font-medium">
              {step.title}
            </p>
            <p className="text-zinc-400 text-sm">
              {step.description}
            </p>
            <span className="text-blue-400 text-xs">
              {step.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
