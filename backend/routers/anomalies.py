from fastapi import APIRouter, Query
from typing import Dict, Any, List, Optional
import numpy as np

router = APIRouter()


@router.get("")
async def get_anomalies(
    method: Optional[str] = None,
    min_score: float = Query(0.0, ge=0.0, le=1.0),
) -> Dict[str, Any]:
    """Get detected anomalies"""
    
    anomalies = [
        {
            "id": "1",
            "je_id": "JE-2025-1234",
            "date": "2025-11-06",
            "amount": 999999,
            "user": "alee",
            "account": "Goodwill",
            "anomaly_score": 0.95,
            "method": "Isolation Forest",
            "reasons": ["Unusual amount", "Rare account", "Time anomaly"],
        },
        {
            "id": "2",
            "je_id": "JE-2025-1189",
            "date": "2025-11-05",
            "amount": 500000,
            "user": "mjohnson",
            "account": "Revenue - Sales",
            "anomaly_score": 0.89,
            "method": "Z-Score",
            "reasons": ["Statistical outlier", "User pattern deviation"],
        },
        {
            "id": "3",
            "je_id": "JE-2025-1156",
            "date": "2025-11-04",
            "amount": 888888,
            "user": "jsmith",
            "account": "Consulting Fees",
            "anomaly_score": 0.87,
            "method": "Benford's Law",
            "reasons": ["First digit anomaly", "Round number pattern"],
        },
    ]
    
    # Apply filters
    if method:
        anomalies = [a for a in anomalies if a["method"].lower() == method.lower()]
    
    anomalies = [a for a in anomalies if a["anomaly_score"] >= min_score]
    
    return {
        "anomalies": anomalies,
        "total": len(anomalies),
    }


@router.get("/metrics")
async def get_anomaly_metrics() -> Dict[str, Any]:
    """Get anomaly detection metrics"""
    return {
        "totalAnomalies": 267,
        "highRisk": 89,
        "mediumRisk": 123,
        "avgScore": 0.72,
    }


@router.get("/methods")
async def get_detection_methods() -> Dict[str, Any]:
    """Get available detection methods and their results"""
    return {
        "methods": [
            {
                "method": "Isolation Forest",
                "description": "Identifies isolated data points in multi-dimensional space",
                "detected": 98,
            },
            {
                "method": "Z-Score Analysis",
                "description": "Statistical outliers based on standard deviations",
                "detected": 87,
            },
            {
                "method": "Benford's Law",
                "description": "First-digit distribution analysis",
                "detected": 82,
            },
        ]
    }


@router.post("/run/{method}")
async def run_anomaly_detection(method: str) -> Dict[str, Any]:
    """Run anomaly detection with specified method"""
    
    # Simulate anomaly detection
    if method == "isolation_forest":
        detected = 98
    elif method == "zscore":
        detected = 87
    elif method == "benford":
        detected = 82
    else:
        detected = 0
    
    return {
        "method": method,
        "detected": detected,
        "status": "completed",
        "message": f"Detected {detected} anomalies using {method}",
    }
