import { Landmark } from "lucide-react";

import { financialSignals } from "@/lib/data";

export function FinancialInsights() {
  return (
    <section className="rounded-lg border border-white/10 bg-panel/80 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Financial Insights</h2>
        <Landmark className="h-5 w-5 text-emerald-signal" aria-hidden="true" />
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <dt className="text-xs text-slate-500">Margin</dt>
          <dd className="mt-1 text-xl font-semibold text-white">21.4%</dd>
        </div>
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <dt className="text-xs text-slate-500">Runway</dt>
          <dd className="mt-1 text-xl font-semibold text-white">18 mo</dd>
        </div>
      </dl>
      <ul className="mt-5 space-y-3">
        {financialSignals.map((signal) => (
          <li className="border-l border-emerald-signal/50 pl-3 text-sm text-slate-300" key={signal}>
            {signal}
          </li>
        ))}
      </ul>
    </section>
  );
}
