"use client";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  FileText,
  Gauge,
  Landmark,
  Loader2,
  Network,
  Radar,
  Server,
  ShieldCheck,
  UploadCloud,
  XCircle,
} from "lucide-react";
import { ChangeEvent, ReactNode, useMemo, useState } from "react";

import {
  API_BASE_URL,
  ExecutiveReportResponse,
  FinancialAnalysisResponse,
  HealthResponse,
  RiskAnalysisResponse,
  UploadedFileResponse,
  api,
  demoFinancialPayload,
  demoReportPayload,
  demoRiskPayload,
} from "@/lib/api";

type ActionKey = "health" | "upload" | "financial" | "risk" | "report";
type ActionState = "idle" | "loading" | "success" | "error";
type TimelineItem = {
  title: string;
  detail: string;
  status: "success" | "error" | "info";
  time: string;
};

const initialTimeline: TimelineItem[] = [
  {
    title: "Demo portfolio loaded",
    detail: "Aegis AI initialized sample enterprise metrics and board intelligence.",
    status: "info",
    time: "Now",
  },
  {
    title: "Agent mesh standing by",
    detail: "Financial, risk, report, and document agents are ready for API execution.",
    status: "success",
    time: "Now",
  },
];

const navItems = [
  { label: "Command Center", icon: Gauge },
  { label: "Upload Center", icon: UploadCloud },
  { label: "Financial Intel", icon: Landmark },
  { label: "Risk Intel", icon: Radar },
  { label: "Executive Report", icon: FileText },
];

export default function Home() {
  const [states, setStates] = useState<Record<ActionKey, ActionState>>({
    health: "idle",
    upload: "idle",
    financial: "idle",
    risk: "idle",
    report: "idle",
  });
  const [errors, setErrors] = useState<Partial<Record<ActionKey, string>>>({});
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [upload, setUpload] = useState<UploadedFileResponse | null>(null);
  const [financial, setFinancial] = useState<FinancialAnalysisResponse | null>(null);
  const [risk, setRisk] = useState<RiskAnalysisResponse | null>(null);
  const [report, setReport] = useState<ExecutiveReportResponse | null>(null);
  const [timeline, setTimeline] = useState<TimelineItem[]>(initialTimeline);

  const completedActions = useMemo(
    () => Object.values(states).filter((state) => state === "success").length,
    [states],
  );

  function pushTimeline(item: Omit<TimelineItem, "time">) {
    setTimeline((current) => [{ ...item, time: new Date().toLocaleTimeString() }, ...current].slice(0, 8));
  }

  async function runAction<T>(key: ActionKey, label: string, action: () => Promise<T>, onSuccess: (data: T) => void) {
    setStates((current) => ({ ...current, [key]: "loading" }));
    setErrors((current) => ({ ...current, [key]: undefined }));

    try {
      const data = await action();
      onSuccess(data);
      setStates((current) => ({ ...current, [key]: "success" }));
      pushTimeline({ title: `${label} completed`, detail: "Backend response received and rendered.", status: "success" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown backend error";
      setStates((current) => ({ ...current, [key]: "error" }));
      setErrors((current) => ({ ...current, [key]: message }));
      pushTimeline({ title: `${label} failed`, detail: message, status: "error" });
    }
  }

  function handleHealth() {
    void runAction("health", "Health check", api.health, setHealth);
  }

  function handleFinancial() {
    void runAction("financial", "Financial intelligence", () => api.financial(demoFinancialPayload), setFinancial);
  }

  function handleRisk() {
    void runAction("risk", "Risk intelligence", () => api.risk(demoRiskPayload), setRisk);
  }

  function handleReport() {
    void runAction("report", "Executive report", () => api.executiveReport(demoReportPayload), setReport);
  }

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    void runAction("upload", "File upload", () => api.upload(file), setUpload);
  }

  return (
    <main className="min-h-screen bg-carbon text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/35 px-5 py-6 backdrop-blur-xl lg:block">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-signal/35 bg-emerald-signal/10">
              <Network className="h-5 w-5 text-emerald-signal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-signal">Aegis AI</p>
              <p className="text-xs text-slate-500">Enterprise OS</p>
            </div>
          </div>

          <nav className="mt-10 space-y-2">
            {navItems.map(({ label, icon: Icon }, index) => (
              <a
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  index === 0
                    ? "border border-cyan-signal/25 bg-cyan-signal/10 text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
                href="#command"
                key={label}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Backend Target</p>
            <p className="mt-2 break-all text-sm text-slate-300">{API_BASE_URL}</p>
            <StatusPill state={states.health} className="mt-4" />
          </div>
        </aside>

        <section className="w-full px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl" id="command">
            <header className="rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-glow backdrop-blur-xl lg:p-6">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-cyan-signal">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                    Enterprise AI Operating System
                  </p>
                  <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-normal text-white sm:text-5xl">
                    Board-grade intelligence across finance, risk, documents, and executive decisions.
                  </h1>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400 sm:text-base">
                    Run live API workflows, inspect agent outputs, and keep leadership aligned with a premium operating
                    dashboard built for high-stakes enterprise teams.
                  </p>
                </div>

                <div className="grid min-w-72 grid-cols-3 gap-3">
                  <HeroStat label="API Actions" value={`${completedActions}/5`} />
                  <HeroStat label="Risk Score" value={risk ? `${risk.risk_score}` : "62"} />
                  <HeroStat label="Margin" value={financial ? `${(financial.operating_margin * 100).toFixed(1)}%` : "23.7%"} />
                </div>
              </div>
            </header>

            <section className="grid gap-4 py-5 md:grid-cols-2 xl:grid-cols-4">
              <Metric title="Liquidity Index" value="88" delta="+7.1%" icon={CircleDollarSign} />
              <Metric title="Enterprise Risk" value={risk ? String(risk.risk_score) : "62" } delta="live" icon={ShieldCheck} />
              <Metric title="AI Workflows" value="5" delta="connected" icon={Activity} />
              <Metric title="Board Actions" value={report ? String(report.decision_requests.length) : "7"} delta="+2" icon={FileText} />
            </section>

            <section className="grid gap-5 xl:grid-cols-[1.05fr_1fr]">
              <WorkflowCard
                title="Upload Center"
                subtitle="Send board packs, finance exports, and risk registers to the backend upload endpoint."
                icon={UploadCloud}
                state={states.upload}
                error={errors.upload}
                action={
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-cyan-signal px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-200">
                    <UploadCloud className="h-4 w-4" aria-hidden="true" />
                    Upload File
                    <input className="sr-only" type="file" onChange={handleUpload} />
                  </label>
                }
              >
                {upload ? (
                  <div className="grid gap-3 sm:grid-cols-3">
                    <ResponseStat label="File" value={upload.filename} />
                    <ResponseStat label="Size" value={`${Math.round(upload.size_bytes / 1024)} KB`} />
                    <ResponseStat label="Type" value={upload.content_type} />
                  </div>
                ) : (
                  <DemoList
                    items={[
                      "Q2 board narrative.pdf",
                      "Treasury liquidity model.xlsx",
                      "Enterprise risk register.csv",
                    ]}
                  />
                )}
              </WorkflowCard>

              <WorkflowCard
                title="API Health"
                subtitle="Validate that the FastAPI service is reachable before running agent workflows."
                icon={Server}
                state={states.health}
                error={errors.health}
                action={<ActionButton onClick={handleHealth} state={states.health} label="Check Health" />}
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  <ResponseStat label="Status" value={health?.status ?? "Demo ready"} />
                  <ResponseStat label="Service" value={health?.service ?? "Aegis AI"} />
                  <ResponseStat label="Environment" value={health?.environment ?? "development"} />
                </div>
              </WorkflowCard>
            </section>

            <section className="mt-5 grid gap-5 xl:grid-cols-3">
              <WorkflowCard
                title="Financial Intelligence"
                subtitle="Analyze growth, margin, leverage, liquidity, and recommended executive actions."
                icon={Landmark}
                state={states.financial}
                error={errors.financial}
                action={<ActionButton onClick={handleFinancial} state={states.financial} label="Run Financial AI" />}
              >
                {financial ? <FinancialResult data={financial} /> : <FinancialDemo />}
              </WorkflowCard>

              <WorkflowCard
                title="Risk Intelligence"
                subtitle="Score enterprise risk exposure and identify mitigation priorities."
                icon={Radar}
                state={states.risk}
                error={errors.risk}
                action={<ActionButton onClick={handleRisk} state={states.risk} label="Run Risk AI" />}
              >
                {risk ? <RiskResult data={risk} /> : <RiskDemo />}
              </WorkflowCard>

              <WorkflowCard
                title="Executive Report"
                subtitle="Generate a board-ready brief from financial, risk, and strategy signals."
                icon={FileText}
                state={states.report}
                error={errors.report}
                action={<ActionButton onClick={handleReport} state={states.report} label="Generate Brief" />}
              >
                {report ? <ReportResult data={report} /> : <DemoList items={demoReportPayload.strategic_priorities} />}
              </WorkflowCard>
            </section>

            <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_0.9fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-white">Enterprise Exposure Map</h2>
                    <p className="mt-1 text-sm text-slate-400">Demo operating signals enriched by live backend results.</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-emerald-signal" aria-hidden="true" />
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Cyber Control Validation", risk?.primary_drivers[0] ?? "Cyber exposure", 82],
                    ["Liquidity Resilience", financial?.growth_signal ?? "stable", 76],
                    ["Board Decision Velocity", report ? "brief generated" : "demo brief ready", 68],
                    ["Document Intelligence", upload ? "file received" : "awaiting upload", 54],
                  ].map(([label, detail, value]) => (
                    <div className="rounded-lg border border-white/10 bg-black/25 p-4" key={label as string}>
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-sm font-medium text-white">{label as string}</p>
                        <p className="text-sm text-cyan-signal">{value as number}%</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{detail as string}</p>
                      <div className="mt-4 h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-emerald-signal to-cyan-signal"
                          style={{ width: `${value as number}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-white">AI Activity Timeline</h2>
                    <p className="mt-1 text-sm text-slate-400">Live workflow status from the operating system.</p>
                  </div>
                  <Clock3 className="h-5 w-5 text-cyan-signal" aria-hidden="true" />
                </div>
                <div className="mt-5 space-y-4">
                  {timeline.map((item, index) => (
                    <div className="flex gap-3" key={`${item.title}-${index}`}>
                      <div className="mt-1">
                        {item.status === "success" ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-signal" aria-hidden="true" />
                        ) : item.status === "error" ? (
                          <XCircle className="h-4 w-4 text-red-400" aria-hidden="true" />
                        ) : (
                          <Activity className="h-4 w-4 text-cyan-signal" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 border-b border-white/10 pb-3">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-white">{item.title}</p>
                          <p className="shrink-0 text-xs text-slate-500">{item.time}</p>
                        </div>
                        <p className="mt-1 text-sm leading-5 text-slate-400">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function WorkflowCard({
  title,
  subtitle,
  icon: Icon,
  state,
  error,
  action,
  children,
}: {
  title: string;
  subtitle: string;
  icon: typeof Activity;
  state: ActionState;
  error?: string;
  action: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-glow backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-signal/25 bg-cyan-signal/10">
            <Icon className="h-5 w-5 text-cyan-signal" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">{title}</h2>
            <p className="mt-1 text-sm leading-5 text-slate-400">{subtitle}</p>
          </div>
        </div>
        <StatusPill state={state} />
      </div>
      <div className="mt-5">{children}</div>
      {error ? (
        <div className="mt-4 rounded-md border border-red-400/25 bg-red-500/10 p-3 text-sm text-red-200">{error}</div>
      ) : null}
      <div className="mt-5">{action}</div>
    </section>
  );
}

function ActionButton({ label, state, onClick }: { label: string; state: ActionState; onClick: () => void }) {
  const loading = state === "loading";
  return (
    <button
      className="inline-flex min-h-10 items-center gap-2 rounded-md bg-emerald-signal px-4 py-2 text-sm font-semibold text-black transition hover:bg-emerald-200 disabled:cursor-wait disabled:opacity-70"
      disabled={loading}
      onClick={onClick}
      type="button"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Bot className="h-4 w-4" aria-hidden="true" />}
      {loading ? "Running" : label}
    </button>
  );
}

function StatusPill({ state, className = "" }: { state: ActionState; className?: string }) {
  const styles = {
    idle: "border-slate-500/25 bg-slate-500/10 text-slate-300",
    loading: "border-cyan-signal/30 bg-cyan-signal/10 text-cyan-signal",
    success: "border-emerald-signal/30 bg-emerald-signal/10 text-emerald-signal",
    error: "border-red-400/30 bg-red-500/10 text-red-200",
  };
  return (
    <span className={`inline-flex items-center rounded border px-2 py-1 text-xs font-medium capitalize ${styles[state]} ${className}`}>
      {state}
    </span>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-4 text-center">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}

function Metric({ title, value, delta, icon: Icon }: { title: string; value: string; delta: string; icon: typeof Activity }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        <Icon className="h-5 w-5 text-cyan-signal" aria-hidden="true" />
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-emerald-signal">{delta}</p>
    </div>
  );
}

function ResponseStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-md border border-white/10 bg-black/25 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function DemoList({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div className="rounded-md border border-white/10 bg-black/25 p-3 text-sm text-slate-300" key={item}>
          {item}
        </div>
      ))}
    </div>
  );
}

function FinancialDemo() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <ResponseStat label="Revenue" value="$486M" />
        <ResponseStat label="Cash" value="$128M" />
      </div>
      <DemoList items={["Margin expansion expected to continue.", "Growth remains stable across enterprise segments."]} />
    </div>
  );
}

function FinancialResult({ data }: { data: FinancialAnalysisResponse }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <ResponseStat label="Margin" value={`${(data.operating_margin * 100).toFixed(1)}%`} />
        <ResponseStat label="Debt/Cash" value={data.debt_to_cash_ratio.toFixed(2)} />
      </div>
      <p className="rounded-md border border-emerald-signal/20 bg-emerald-signal/10 p-3 text-sm leading-6 text-emerald-50">
        {data.insight}
      </p>
      <DemoList items={data.recommended_actions} />
    </div>
  );
}

function RiskDemo() {
  return (
    <div className="space-y-3">
      {[
        ["Cyber exposure", 82],
        ["Regulatory pressure", 71],
        ["Supplier concentration", 49],
      ].map(([label, value]) => (
        <RiskBar label={label as string} value={value as number} key={label as string} />
      ))}
    </div>
  );
}

function RiskResult({ data }: { data: RiskAnalysisResponse }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-md border border-white/10 bg-black/25 p-3">
        <div>
          <p className="text-xs text-slate-500">Severity</p>
          <p className="mt-1 text-sm font-semibold capitalize text-white">{data.severity}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Risk Score</p>
          <p className="mt-1 text-2xl font-semibold text-cyan-signal">{data.risk_score}</p>
        </div>
      </div>
      {data.primary_drivers.map((driver, index) => (
        <RiskBar label={driver} value={Math.max(42, data.risk_score - index * 12)} key={driver} />
      ))}
      <DemoList items={data.mitigation_plan} />
    </div>
  );
}

function RiskBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="font-medium text-white">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-gradient-to-r from-emerald-signal to-cyan-signal" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ReportResult({ data }: { data: ExecutiveReportResponse }) {
  return (
    <div className="space-y-4">
      <div className="rounded-md border border-cyan-signal/20 bg-cyan-signal/10 p-3">
        <p className="text-sm font-semibold text-white">{data.title}</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">{data.summary}</p>
      </div>
      <DemoList items={data.board_brief} />
      <div className="rounded-md border border-emerald-signal/20 bg-emerald-signal/10 p-3">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-signal">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          Decision Requests
        </div>
        <DemoList items={data.decision_requests} />
      </div>
    </div>
  );
}
