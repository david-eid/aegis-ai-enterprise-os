export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8001";

export type HealthResponse = {
  status: string;
  service: string;
  environment: string;
};

export type UploadedFileResponse = {
  filename: string;
  content_type: string;
  size_bytes: number;
  storage_path: string;
  uploaded_at: string;
};

export type FinancialAnalysisRequest = {
  company_name: string;
  revenue: number;
  operating_expense: number;
  cash_balance: number;
  debt: number;
  growth_rate: number;
};

export type FinancialAnalysisResponse = {
  company_name: string;
  operating_margin: number;
  debt_to_cash_ratio: number;
  growth_signal: string;
  insight: string;
  recommended_actions: string[];
};

export type RiskAnalysisRequest = {
  business_unit: string;
  market_volatility: number;
  regulatory_exposure: number;
  cyber_exposure: number;
  supplier_concentration: number;
};

export type RiskAnalysisResponse = {
  business_unit: string;
  risk_score: number;
  severity: string;
  primary_drivers: string[];
  mitigation_plan: string[];
};

export type ExecutiveReportRequest = {
  organization: string;
  reporting_period: string;
  financial_highlights: string[];
  risk_highlights: string[];
  strategic_priorities: string[];
};

export type ExecutiveReportResponse = {
  title: string;
  summary: string;
  board_brief: string[];
  decision_requests: string[];
};

async function requestJson<TResponse, TPayload = unknown>(path: string, payload?: TPayload): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: payload ? "POST" : "GET",
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<TResponse>;
}

export const api = {
  health: () => requestJson<HealthResponse>("/health"),
  financial: (payload: FinancialAnalysisRequest) =>
    requestJson<FinancialAnalysisResponse, FinancialAnalysisRequest>("/api/analyze/financial", payload),
  risk: (payload: RiskAnalysisRequest) =>
    requestJson<RiskAnalysisResponse, RiskAnalysisRequest>("/api/analyze/risk", payload),
  executiveReport: (payload: ExecutiveReportRequest) =>
    requestJson<ExecutiveReportResponse, ExecutiveReportRequest>("/api/reports/executive", payload),
  upload: async (file: File): Promise<UploadedFileResponse> => {
    const body = new FormData();
    body.append("file", file);

    const response = await fetch(`${API_BASE_URL}/api/uploads`, {
      method: "POST",
      body,
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || `${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<UploadedFileResponse>;
  },
};

export const demoFinancialPayload: FinancialAnalysisRequest = {
  company_name: "Aegis Global Holdings",
  revenue: 486000000,
  operating_expense: 371000000,
  cash_balance: 128000000,
  debt: 162000000,
  growth_rate: 0.137,
};

export const demoRiskPayload: RiskAnalysisRequest = {
  business_unit: "Global Operations",
  market_volatility: 0.58,
  regulatory_exposure: 0.71,
  cyber_exposure: 0.82,
  supplier_concentration: 0.49,
};

export const demoReportPayload: ExecutiveReportRequest = {
  organization: "Aegis Global Holdings",
  reporting_period: "Q2 FY2026",
  financial_highlights: [
    "Revenue quality remains strong across enterprise services and infrastructure.",
    "Operating margin expansion is being supported by disciplined expense governance.",
    "Liquidity remains adequate for planned strategic investments.",
  ],
  risk_highlights: [
    "Cyber exposure is the leading enterprise risk driver this period.",
    "Regulatory complexity increased in two priority operating regions.",
    "Supplier concentration requires renewed mitigation tracking.",
  ],
  strategic_priorities: [
    "Accelerate AI-enabled finance operations.",
    "Strengthen cyber control validation across critical systems.",
    "Prepare board-level downside scenarios for capital allocation.",
  ],
};
