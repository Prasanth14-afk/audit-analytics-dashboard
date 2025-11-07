from fastapi import APIRouter
from typing import Dict, Any, List

router = APIRouter()


@router.get("/results")
async def get_control_results() -> Dict[str, Any]:
    """Get control testing results"""
    return {
        "totalTests": 15,
        "passed": 11,
        "failed": 4,
        "passRate": 73.3,
        "controls": [
            {
                "id": 1,
                "control": "Segregation of Duties",
                "description": "Preparer and approver must be different users",
                "tested": 12847,
                "passed": 12689,
                "failed": 158,
                "status": "fail",
                "evidence": "158 JEs with same prep/approval user",
            },
            {
                "id": 2,
                "control": "3-Way Match",
                "description": "PO, receipt, and invoice must match",
                "tested": 3421,
                "passed": 3398,
                "failed": 23,
                "status": "pass",
                "evidence": "23 invoices without matching PO/receipt",
            },
            {
                "id": 3,
                "control": "Business Hours Posting",
                "description": "JEs should be posted during business hours (8 AM - 6 PM)",
                "tested": 12847,
                "passed": 12456,
                "failed": 391,
                "status": "fail",
                "evidence": "391 JEs posted outside business hours",
            },
            {
                "id": 4,
                "control": "Weekend Posting Review",
                "description": "Weekend postings require additional approval",
                "tested": 567,
                "passed": 545,
                "failed": 22,
                "status": "pass",
                "evidence": "22 weekend postings lack additional approval",
            },
            {
                "id": 5,
                "control": "EOY Posting Spike",
                "description": "Unusual volume at period end requires review",
                "tested": 1,
                "passed": 0,
                "failed": 1,
                "status": "fail",
                "evidence": "45% increase in last 3 days of period",
            },
        ],
        "trend": [
            {"month": "Jul", "passRate": 68},
            {"month": "Aug", "passRate": 71},
            {"month": "Sep", "passRate": 69},
            {"month": "Oct", "passRate": 73},
            {"month": "Nov", "passRate": 73},
        ],
    }
