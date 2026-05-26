export function SkillBar({
  name,
  level,
}: {
  name: string;
  level: number;
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm text-zinc-300">
        <span>{name}</span>
        <span>{level}%</span>
      </div>

      <div className="w-full h-2 bg-zinc-800 rounded-full mt-1">
        <div
          className="h-2 bg-blue-500 rounded-full"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
