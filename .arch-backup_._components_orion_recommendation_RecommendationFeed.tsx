export function RecommendationFeed({ items }: any) {
  const colors: any = {
    high: "border-red-500 text-red-400",
    medium: "border-yellow-500 text-yellow-400",
    low: "border-green-500 text-green-400",
  };

  return (
    <div className="space-y-3">
      {items?.map((item: any, idx: number) => (
        <div
          key={idx}
          className={`p-4 rounded-xl bg-zinc-900 border ${colors[item.priority]}`}
        >
          <h3 className="font-semibold">
            {item.title}
          </h3>
          <p className="text-sm text-zinc-300">
            {item.message}
          </p>
        </div>
      ))}
    </div>
  );
}
