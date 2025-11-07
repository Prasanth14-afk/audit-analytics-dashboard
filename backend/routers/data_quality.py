from fastapi import APIRouter
from typing import Dict, Any, List

router = APIRouter()


@router.get("/metrics")
async def get_dq_metrics() -> Dict[str, Any]:
    """Get data quality metrics"""
    return {
        "completeness": 94.2,
        "accuracy": 97.8,
        "timeliness": 89.3,
        "totalIssues": 487,
    }


@router.get("/issues")
async def get_dq_issues(table: str = None) -> Dict[str, Any]:
    """Get data quality issues"""
    issues = [
        {
            "id": 1,
            "table": "journal_entries",
            "field": "approved_by",
            "issue": "Null value in required field",
            "count": 23,
            "severity": "high",
        },
        {
            "id": 2,
            "table": "invoices",
            "field": "due_date",
            "issue": "Date before invoice_date",
            "count": 15,
            "severity": "high",
        },
        {
            "id": 3,
            "table": "vendors",
            "field": "tax_id",
            "issue": "Invalid format",
            "count": 34,
            "severity": "medium",
        },
        {
            "id": 4,
            "table": "journal_entries",
            "field": "amount_dr",
            "issue": "Negative value in debit column",
            "count": 8,
            "severity": "high",
        },
        {
            "id": 5,
            "table": "invoices",
            "field": "vendor_id",
            "issue": "Orphan foreign key",
            "count": 19,
            "severity": "high",
        },
    ]
    
    if table:
        issues = [i for i in issues if i["table"] == table]
    
    return {"issues": issues}


@router.get("/tests")
async def get_dq_tests() -> Dict[str, Any]:
    """Get data quality test results"""
    return {
        "tests": [
            {"test": "Null Value Check", "passed": 12643, "failed": 156, "status": "warning"},
            {"test": "Data Type Validation", "passed": 12710, "failed": 89, "status": "warning"},
            {"test": "Range Validation", "passed": 12732, "failed": 67, "status": "success"},
            {"test": "Foreign Key Integrity", "passed": 12754, "failed": 45, "status": "warning"},
            {"test": "Duplicate Detection", "passed": 12721, "failed": 78, "status": "success"},
            {"test": "Format Validation", "passed": 12747, "failed": 52, "status": "success"},
        ]
    }
