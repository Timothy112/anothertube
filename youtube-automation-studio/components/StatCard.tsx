import { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "neutral",
}: {
  label: string;
  value: string;
  delta?: string;
  icon: LucideIcon;
  tone?: "neutral" | "up" | "down";
}) {
  const deltaColor =
    tone === "up" ? "text-encode" : tone === "down" ? "text-signal" : "text-text-secondary";

  return (
    <div className="rounded-lg border border-hairline bg-surface p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[12px] text-text-secondary">{label}</span>
        <Icon size={15} className="text-text-faint" />
      </div>
      <div className="flex items-end justify-between">
        <span className="font-display font-bold text-2xl tabular">{value}</span>
        {delta && <span className={`text-[12px] font-mono ${deltaColor}`}>{delta}</span>}
      </div>
    </div>
  );
}
