export function Button({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "px-6 py-3 rounded-xl font-medium transition-all";

  const styles =
    variant === "primary"
      ? "bg-purple-600 hover:bg-purple-500 text-white"
      : "border border-white/10 bg-white/5 hover:bg-white/10 text-white";

  return <button className={`${base} ${styles}`}>{children}</button>;
}
