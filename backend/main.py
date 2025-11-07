from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import kpi, data_quality, controls, journal_entries, anomalies, otc_ptp, admin

app = FastAPI(
    title="Audit Analytics API",
    description="Advanced audit analytics platform for AuditFlow Platform",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(kpi.router, prefix="/kpi", tags=["KPIs"])
app.include_router(data_quality.router, prefix="/dq", tags=["Data Quality"])
app.include_router(controls.router, prefix="/controls", tags=["Controls Testing"])
app.include_router(journal_entries.router, prefix="/je", tags=["Journal Entries"])
app.include_router(anomalies.router, prefix="/anomalies", tags=["Anomaly Detection"])
app.include_router(otc_ptp.router, prefix="/otc-ptp", tags=["OTC/PTP"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])


@app.get("/")
async def root():
    return {
        "message": "Audit Analytics API",
        "version": "1.0.0",
        "status": "operational",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
