from fastapi import APIRouter, Query
from typing import Dict, Any, List, Optional

router = APIRouter()


@router.get("")
async def get_journal_entries(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    source: Optional[str] = None,
    user: Optional[str] = None,
    flagged_only: bool = False,
) -> Dict[str, Any]:
    """Get journal entries with filters and pagination"""
    
    entries = [
        {
            "je_id": "JE-2025-1234",
            "date": "2025-11-06 23:45",
            "amount_dr": 100000,
            "amount_cr": 100000,
            "account": "Revenue - Sales",
            "user": "jsmith",
            "source": "Manual",
            "flags": ["Late Night", "Round Number"],
        },
        {
            "je_id": "JE-2025-1189",
            "date": "2025-11-05 18:30",
            "amount_dr": 50000,
            "amount_cr": 50000,
            "account": "Marketing Expense",
            "user": "mjohnson",
            "source": "Manual",
            "flags": ["SoD Violation", "Round Number"],
        },
        {
            "je_id": "JE-2025-1156",
            "date": "2025-11-04 22:15",
            "amount_dr": 75000,
            "amount_cr": 75000,
            "account": "Consulting Fees",
            "user": "alee",
            "source": "Manual",
            "flags": ["Late Night", "Rare Account"],
        },
    ]
    
    # Apply filters
    if source:
        entries = [e for e in entries if e["source"].lower() == source.lower()]
    if user:
        entries = [e for e in entries if e["user"] == user]
    if flagged_only:
        entries = [e for e in entries if len(e["flags"]) > 0]
    
    return {
        "entries": entries,
        "total": len(entries),
        "page": page,
        "limit": limit,
    }


@router.get("/metrics")
async def get_je_metrics() -> Dict[str, Any]:
    """Get journal entry metrics"""
    return {
        "totalJEs": 12847,
        "manualJEs": 4523,
        "flaggedJEs": 892,
        "avgAmount": 35723,
    }


@router.get("/risk-indicators")
async def get_risk_indicators() -> Dict[str, Any]:
    """Get common risk indicators"""
    return {
        "indicators": [
            {"indicator": "Late Night Postings (after 10 PM)", "count": 234},
            {"indicator": "Round Number Amounts ($X,000.00)", "count": 567},
            {"indicator": "Weekend Postings", "count": 189},
            {"indicator": "High Value (>$100k)", "count": 423},
            {"indicator": "Rare Account Usage", "count": 156},
            {"indicator": "Benford's Law Deviations", "count": 89},
        ]
    }
