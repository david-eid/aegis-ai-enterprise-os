import { AlertTriangle } from "lucide-react";

import { riskDrivers } from "@/lib/data";

export function RiskAnalytics() {
  return (
    <section className="rounded-lg border border-white/10 bg-panel/80 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Risk Analytics</h2>
        <AlertTriangle className="h-5 w-5 text-cyan-signal" aria-hidden="true" />
      </div>
      <div className="mt-5 space-y-4">
        {riskDrivers.map((driver) => (
          <div key={driver.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">{driver.name}</span>
              <span className="font-medium text-white">{driver.score}</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-signal to-cyan-signal"
                style={{ width: `${driver.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
