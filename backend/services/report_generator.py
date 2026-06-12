from schemas.reports import ExecutiveReportRequest, ExecutiveReportResponse


class ExecutiveReportGenerator:
    def generate(self, payload: ExecutiveReportRequest) -> ExecutiveReportResponse:
        title = f"{payload.organization} Executive Intelligence Brief - {payload.reporting_period}"

        summary = (
            f"{payload.organization} enters {payload.reporting_period} with "
            f"{len(payload.financial_highlights)} financial signals, "
            f"{len(payload.risk_highlights)} risk signals, and "
            f"{len(payload.strategic_priorities)} strategic priorities under review."
        )

        board_brief = [
            *(payload.financial_highlights or ["Financial performance remains under active monitoring."]),
            *(payload.risk_highlights or ["Enterprise risk posture remains within defined governance cadence."]),
            *(payload.strategic_priorities or ["Leadership should confirm the next operating priorities."]),
        ][:6]

        decision_requests = [
            "Approve priority initiatives requiring cross-functional execution.",
            "Confirm risk tolerance for the next reporting period.",
            "Authorize deeper analysis for material variance drivers.",
        ]

        return ExecutiveReportResponse(
            title=title,
            summary=summary,
            board_brief=board_brief,
            decision_requests=decision_requests,
        )
