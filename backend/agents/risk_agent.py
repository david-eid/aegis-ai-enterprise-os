from agents.base import AgentResult
from schemas.analysis import RiskAnalysisRequest, RiskAnalysisResponse
from services.risk_analysis import RiskAnalysisService


class RiskAgent:
    name = "enterprise-risk-agent"

    def __init__(self, service: RiskAnalysisService | None = None) -> None:
        self.service = service or RiskAnalysisService()

    def run(self, payload: RiskAnalysisRequest) -> AgentResult[RiskAnalysisResponse]:
        return AgentResult(agent=self.name, output=self.service.analyze(payload), confidence=0.84)
