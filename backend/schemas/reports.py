from pydantic import BaseModel, Field


class ExecutiveReportRequest(BaseModel):
    organization: str = Field(..., examples=["Aegis Capital Partners"])
    reporting_period: str = Field(..., examples=["Q2 FY2026"])
    financial_highlights: list[str] = Field(default_factory=list)
    risk_highlights: list[str] = Field(default_factory=list)
    strategic_priorities: list[str] = Field(default_factory=list)


class ExecutiveReportResponse(BaseModel):
    title: str
    summary: str
    board_brief: list[str]
    decision_requests: list[str]
