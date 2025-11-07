from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter()


@router.get("/otc/metrics")
async def get_otc_metrics() -> Dict[str, Any]:
    """Get Order-to-Cash metrics"""
    return {
        "dso": 42,
        "totalAR": 156000000,
        "overdueInvoices": 234,
        "collectionRate": 94.5,
        "trend": [
            {"month": "Jul", "dso": 45, "target": 40},
            {"month": "Aug", "dso": 43, "target": 40},
            {"month": "Sep", "dso": 44, "target": 40},
            {"month": "Oct", "dso": 41, "target": 40},
            {"month": "Nov", "dso": 42, "target": 40},
        ],
    }


@router.get("/ptp/metrics")
async def get_ptp_metrics() -> Dict[str, Any]:
    """Get Procure-to-Pay metrics"""
    return {
        "dpo": 38,
        "totalAP": 89000000,
        "earlyPayments": 567,
        "vendorCount": 3421,
        "trend": [
            {"month": "Jul", "dpo": 35, "target": 35},
            {"month": "Aug", "dpo": 37, "target": 35},
            {"month": "Sep", "dpo": 36, "target": 35},
            {"month": "Oct", "dpo": 39, "target": 35},
            {"month": "Nov", "dpo": 38, "target": 35},
        ],
    }


@router.get("/vendors/top")
async def get_top_vendors(limit: int = 5) -> Dict[str, Any]:
    """Get top vendors by spend"""
    vendors = [
        {"vendor": "Tech Solutions Inc", "spend": 12500000, "invoices": 156},
        {"vendor": "Global Logistics Ltd", "spend": 8900000, "invoices": 234},
        {"vendor": "Office Supplies Co", "spend": 4500000, "invoices": 567},
        {"vendor": "Consulting Partners", "spend": 6700000, "invoices": 89},
        {"vendor": "Equipment Rental LLC", "spend": 3200000, "invoices": 123},
    ]
    
    return {"vendors": vendors[:limit]}


@router.get("/duplicates")
async def get_duplicate_invoices() -> Dict[str, Any]:
    """Get potential duplicate invoices"""
    return {
        "duplicates": [
            {
                "id": 1,
                "invoice1": "INV-2025-5678",
                "invoice2": "INV-2025-5689",
                "vendor": "Tech Solutions Inc",
                "amount": 50000,
                "date": "2025-11-05",
                "status": "Under Review",
            },
            {
                "id": 2,
                "invoice1": "INV-2025-4321",
                "invoice2": "INV-2025-4329",
                "vendor": "Global Logistics Ltd",
                "amount": 35000,
                "date": "2025-11-04",
                "status": "Confirmed Duplicate",
            },
        ]
    }
