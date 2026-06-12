from fastapi import Depends, FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import ORJSONResponse

from agents import ExecutiveReportAgent, FinancialAgent, RiskAgent
from config import Settings, get_settings
from schemas import (
    ExecutiveReportRequest,
    ExecutiveReportResponse,
    FinancialAnalysisRequest,
    FinancialAnalysisResponse,
    RiskAnalysisRequest,
    RiskAnalysisResponse,
    UploadedFileResponse,
)
from services import FileStorageService


app = FastAPI(
    title="Aegis AI API",
    description="Enterprise AI operating system backend for financial, risk, and executive intelligence.",
    version="0.1.0",
    default_response_class=ORJSONResponse,
)

settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health(settings: Settings = Depends(get_settings)) -> dict[str, str]:
    return {"status": "healthy", "service": settings.app_name, "environment": settings.app_env}


@app.post("/api/uploads", response_model=UploadedFileResponse)
async def upload_file(
    file: UploadFile = File(...),
    settings: Settings = Depends(get_settings),
) -> UploadedFileResponse:
    return await FileStorageService(settings).store(file)


@app.post("/api/analyze/financial", response_model=FinancialAnalysisResponse)
def analyze_financial(payload: FinancialAnalysisRequest) -> FinancialAnalysisResponse:
    return FinancialAgent().run(payload).output


@app.post("/api/analyze/risk", response_model=RiskAnalysisResponse)
def analyze_risk(payload: RiskAnalysisRequest) -> RiskAnalysisResponse:
    return RiskAgent().run(payload).output


@app.post("/api/reports/executive", response_model=ExecutiveReportResponse)
def generate_executive_report(payload: ExecutiveReportRequest) -> ExecutiveReportResponse:
    return ExecutiveReportAgent().run(payload).output
