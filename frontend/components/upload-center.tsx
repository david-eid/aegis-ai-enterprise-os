import { FileUp, ShieldCheck } from "lucide-react";

export function UploadCenter() {
  return (
    <section className="rounded-lg border border-white/10 bg-panel/80 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white">Upload Center</h2>
          <p className="mt-1 text-sm text-slate-400">Financial statements, risk registers, board packs</p>
        </div>
        <ShieldCheck className="h-5 w-5 text-emerald-signal" aria-hidden="true" />
      </div>
      <label className="mt-5 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-cyan-signal/35 bg-cyan-signal/[0.04] px-6 text-center transition hover:border-cyan-signal/70">
        <FileUp className="h-8 w-8 text-cyan-signal" aria-hidden="true" />
        <span className="mt-3 text-sm font-medium text-white">Drop intelligence files or select uploads</span>
        <span className="mt-1 text-xs text-slate-500">PDF, XLSX, CSV, DOCX up to configured API limits</span>
        <input className="sr-only" type="file" multiple />
      </label>
    </section>
  );
}
