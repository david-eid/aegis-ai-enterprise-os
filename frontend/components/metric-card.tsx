import { clsx } from "clsx";

type MetricCardProps = {
  label: string;
  value: string;
  delta: string;
  tone: "emerald" | "cyan";
};

export function MetricCard({ label, value, delta, tone }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-slate-400">{label}</p>
        <span
          className={clsx(
            "rounded border px-2 py-1 text-xs font-medium",
            tone === "emerald"
              ? "border-emerald-signal/30 bg-emerald-signal/10 text-emerald-signal"
              : "border-cyan-signal/30 bg-cyan-signal/10 text-cyan-signal",
          )}
        >
          {delta}
        </span>
      </div>
      <div className="mt-4 text-4xl font-semibold tracking-normal text-white">{value}</div>
    </div>
  );
}
