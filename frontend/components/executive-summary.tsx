import { ClipboardCheck } from "lucide-react";

import { executiveBrief } from "@/lib/data";

export function ExecutiveSummary() {
  return (
    <section className="rounded-lg border border-white/10 bg-panel/80 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Executive Summary</h2>
        <ClipboardCheck className="h-5 w-5 text-cyan-signal" aria-hidden="true" />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">
        Aegis AI has identified improving financial resilience with elevated operational risk in cyber and compliance
        domains. The recommended posture is targeted acceleration with disciplined control validation.
      </p>
      <div className="mt-5 space-y-3">
        {executiveBrief.map((item, index) => (
          <div className="flex gap-3 rounded-md border border-white/10 bg-black/20 p-3" key={item}>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-emerald-signal/15 text-xs font-semibold text-emerald-signal">
              {index + 1}
            </span>
            <p className="text-sm text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
