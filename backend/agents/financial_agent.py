from agents.base import AgentResult
from schemas.analysis import FinancialAnalysisRequest, FinancialAnalysisResponse
from services.financial_analysis import FinancialAnalysisService


class FinancialAgent:
    name = "financial-intelligence-agent"

    def __init__(self, service: FinancialAnalysisService | None = None) -> None:
        self.service = service or FinancialAnalysisService()

    def run(self, payload: FinancialAnalysisRequest) -> AgentResult[FinancialAnalysisResponse]:
        return AgentResult(agent=self.name, output=self.service.analyze(payload), confidence=0.88)
