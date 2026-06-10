type StatCardProps = {
  label: string;
  value: string;
  note?: string;
  tone?: "default" | "gold" | "danger";
};

export function StatCard({ label, value, note, tone = "default" }: StatCardProps) {
  const valueClass =
    tone === "gold" ? "text-gold" : tone === "danger" ? "text-danger" : "text-white";

  return (
    <div className="surface rounded-lg p-5">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className={`mt-2 text-2xl font-semibold ${valueClass}`}>{value}</p>
      {note ? <p className="mt-2 text-sm text-zinc-500">{note}</p> : null}
    </div>
  );
}
