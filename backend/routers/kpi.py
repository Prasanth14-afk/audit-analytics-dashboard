from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter()


@router.get("/overview")
async def get_overview_kpis(period: str = "2025-11") -> Dict[str, Any]:
    """Get overview KPIs for the dashboard"""
    return {
        "totalJEs": 12847,
        "totalAmount": 458900000,
        "suppliers": 3421,
        "riskScore": 72,
        "periodTrend": [
            {"month": "Jan", "amount": 38000000, "count": 1200},
            {"month": "Feb", "amount": 42000000, "count": 1350},
            {"month": "Mar", "amount": 39000000, "count": 1280},
            {"month": "Apr", "amount": 45000000, "count": 1420},
            {"month": "May", "amount": 41000000, "count": 1310},
            {"month": "Jun", "amount": 48000000, "count": 1580},
            {"month": "Jul", "amount": 43000000, "count": 1390},
            {"month": "Aug", "amount": 46000000, "count": 1460},
            {"month": "Sep", "amount": 44000000, "count": 1400},
            {"month": "Oct", "amount": 47000000, "count": 1520},
            {"month": "Nov", "amount": 42000000, "count": 1340},
        ],
        "topAccounts": [
            {"account": "Revenue", "value": 156000000},
            {"account": "COGS", "value": 89000000},
            {"account": "Operating Exp", "value": 67000000},
            {"account": "Payroll", "value": 45000000},
            {"account": "Fixed Assets", "value": 38000000},
            {"account": "Other", "value": 63900000},
        ],
        "businessUnits": [
            {"name": "North America", "value": 180000000},
            {"name": "Europe", "value": 135000000},
            {"name": "Asia Pacific", "value": 98000000},
            {"name": "Latin America", "value": 45900000},
        ],
    }
