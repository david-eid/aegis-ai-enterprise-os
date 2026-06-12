from schemas.analysis import FinancialAnalysisRequest, FinancialAnalysisResponse


class FinancialAnalysisService:
    def analyze(self, payload: FinancialAnalysisRequest) -> FinancialAnalysisResponse:
        operating_income = payload.revenue - payload.operating_expense
        margin = operating_income / payload.revenue if payload.revenue else 0
        debt_to_cash = payload.debt / payload.cash_balance if payload.cash_balance else payload.debt

        if payload.growth_rate >= 0.15 and margin >= 0.18:
            growth_signal = "accelerating"
        elif payload.growth_rate >= 0.03:
            growth_signal = "stable"
        else:
            growth_signal = "constrained"

        actions = [
            "Prioritize capital allocation toward highest-margin business lines.",
            "Model downside liquidity scenarios over the next two quarters.",
        ]
        if debt_to_cash > 1.5:
            actions.append("Reduce leverage exposure or refinance near-term obligations.")

        insight = (
            f"{payload.company_name} is operating at a {margin:.1%} margin with "
            f"{growth_signal} growth momentum and a {debt_to_cash:.2f} debt-to-cash ratio."
        )

        return FinancialAnalysisResponse(
            company_name=payload.company_name,
            operating_margin=round(margin, 4),
            debt_to_cash_ratio=round(debt_to_cash, 4),
            growth_signal=growth_signal,
            insight=insight,
            recommended_actions=actions,
        )
