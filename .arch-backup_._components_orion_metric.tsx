export function Metric({
  label,
  value,
  color = "white",
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
      <p className="text-zinc-400 text-xs">{label}</p>
      <p className={`text-lg font-bold text-${color}`}>
        {value}
      </p>
    </div>
  );
}
