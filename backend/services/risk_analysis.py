from schemas.analysis import RiskAnalysisRequest, RiskAnalysisResponse


class RiskAnalysisService:
    weights = {
        "market_volatility": 0.25,
        "regulatory_exposure": 0.25,
        "cyber_exposure": 0.3,
        "supplier_concentration": 0.2,
    }

    def analyze(self, payload: RiskAnalysisRequest) -> RiskAnalysisResponse:
        score = round(
            (
                payload.market_volatility * self.weights["market_volatility"]
                + payload.regulatory_exposure * self.weights["regulatory_exposure"]
                + payload.cyber_exposure * self.weights["cyber_exposure"]
                + payload.supplier_concentration * self.weights["supplier_concentration"]
            )
            * 100
        )

        if score >= 75:
            severity = "critical"
        elif score >= 55:
            severity = "elevated"
        elif score >= 35:
            severity = "moderate"
        else:
            severity = "controlled"

        drivers = self._top_drivers(payload)
        plan = [
            "Assign accountable owners for each primary risk driver.",
            "Refresh mitigation controls and board reporting cadence.",
            "Run a 30-day validation cycle for control effectiveness.",
        ]

        return RiskAnalysisResponse(
            business_unit=payload.business_unit,
            risk_score=score,
            severity=severity,
            primary_drivers=drivers,
            mitigation_plan=plan,
        )

    def _top_drivers(self, payload: RiskAnalysisRequest) -> list[str]:
        values = {
            "Market volatility": payload.market_volatility,
            "Regulatory exposure": payload.regulatory_exposure,
            "Cyber exposure": payload.cyber_exposure,
            "Supplier concentration": payload.supplier_concentration,
        }
        return [name for name, _ in sorted(values.items(), key=lambda item: item[1], reverse=True)[:3]]
