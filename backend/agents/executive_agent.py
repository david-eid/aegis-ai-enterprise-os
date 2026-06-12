from agents.base import AgentResult
from schemas.reports import ExecutiveReportRequest, ExecutiveReportResponse
from services.report_generator import ExecutiveReportGenerator


class ExecutiveReportAgent:
    name = "executive-report-agent"

    def __init__(self, generator: ExecutiveReportGenerator | None = None) -> None:
        self.generator = generator or ExecutiveReportGenerator()

    def run(self, payload: ExecutiveReportRequest) -> AgentResult[ExecutiveReportResponse]:
        return AgentResult(agent=self.name, output=self.generator.generate(payload), confidence=0.9)
