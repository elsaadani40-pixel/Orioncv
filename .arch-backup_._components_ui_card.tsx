export function Card({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      {title && (
        <h3 className="text-lg font-semibold mb-3 text-white">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
