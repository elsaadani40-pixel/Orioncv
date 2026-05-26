export function InsightFeed({ insights }: any) {
  const colors: any = {
    warning: "border-yellow-500 text-yellow-400",
    danger: "border-red-500 text-red-400",
    info: "border-blue-500 text-blue-400",
    success: "border-green-500 text-green-400",
  };

  return (
    <div className="space-y-3">
      {insights?.map((i: any, idx: number) => (
        <div
          key={idx}
          className={`p-4 rounded-xl bg-zinc-900 border ${colors[i.type]}`}
        >
          <h3 className="font-semibold">{i.title}</h3>
          <p className="text-sm text-zinc-300">
            {i.message}
          </p>
        </div>
      ))}
    </div>
  );
}
