from pydantic import BaseModel, Field


class FinancialAnalysisRequest(BaseModel):
    company_name: str = Field(..., examples=["Apex Manufacturing Group"])
    revenue: float = Field(..., ge=0)
    operating_expense: float = Field(..., ge=0)
    cash_balance: float = Field(..., ge=0)
    debt: float = Field(..., ge=0)
    growth_rate: float = Field(..., description="Trailing growth rate as a decimal, for example 0.14.")


class FinancialAnalysisResponse(BaseModel):
    company_name: str
    operating_margin: float
    debt_to_cash_ratio: float
    growth_signal: str
    insight: str
    recommended_actions: list[str]


class RiskAnalysisRequest(BaseModel):
    business_unit: str = Field(..., examples=["Global Supply Chain"])
    market_volatility: float = Field(..., ge=0, le=1)
    regulatory_exposure: float = Field(..., ge=0, le=1)
    cyber_exposure: float = Field(..., ge=0, le=1)
    supplier_concentration: float = Field(..., ge=0, le=1)


class RiskAnalysisResponse(BaseModel):
    business_unit: str
    risk_score: int
    severity: str
    primary_drivers: list[str]
    mitigation_plan: list[str]
