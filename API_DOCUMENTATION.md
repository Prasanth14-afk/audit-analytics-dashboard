# API Documentation

Complete reference for the Audit Analytics API endpoints.

## Base URL

Development: `http://localhost:8000`
Production: `https://your-api-domain.com`

## Authentication

Currently no authentication required for demo. In production, implement JWT or OAuth2.

## Endpoints

### Health Check

**GET /** 
Returns API status and version

Response:
```json
{
  "message": "Audit Analytics API",
  "version": "1.0.0",
  "status": "operational"
}
```

**GET /health**
Health check endpoint

Response:
```json
{
  "status": "healthy"
}
```

### KPI Endpoints

**GET /kpi/overview**
Get overview dashboard KPIs and trends

Query Parameters:
- `period` (optional): Period in YYYY-MM format

Response:
```json
{
  "totalJEs": 12847,
  "totalAmount": 458900000,
  "suppliers": 3421,
  "riskScore": 72,
  "periodTrend": [...],
  "topAccounts": [...],
  "businessUnits": [...]
}
```

### Data Quality Endpoints

**GET /dq/metrics**
Get data quality metrics

Response:
```json
{
  "completeness": 94.2,
  "accuracy": 97.8,
  "timeliness": 89.3,
  "totalIssues": 487
}
```

**GET /dq/issues**
Get data quality issues

Query Parameters:
- `table` (optional): Filter by table name

Response:
```json
{
  "issues": [
    {
      "id": 1,
      "table": "journal_entries",
      "field": "approved_by",
      "issue": "Null value in required field",
      "count": 23,
      "severity": "high"
    }
  ]
}
```

**GET /dq/tests**
Get data quality test results

Response:
```json
{
  "tests": [
    {
      "test": "Null Value Check",
      "passed": 12643,
      "failed": 156,
      "status": "warning"
    }
  ]
}
```

### Controls Testing Endpoints

**GET /controls/results**
Get control testing results

Response:
```json
{
  "totalTests": 15,
  "passed": 11,
  "failed": 4,
  "passRate": 73.3,
  "controls": [...],
  "trend": [...]
}
```

### Journal Entry Endpoints

**GET /je**
Get journal entries with filters

Query Parameters:
- `page` (default: 1): Page number
- `limit` (default: 50, max: 100): Results per page
- `source` (optional): Filter by source (Manual/System)
- `user` (optional): Filter by user
- `flagged_only` (default: false): Show only flagged entries

Response:
```json
{
  "entries": [...],
  "total": 892,
  "page": 1,
  "limit": 50
}
```

**GET /je/metrics**
Get journal entry metrics

Response:
```json
{
  "totalJEs": 12847,
  "manualJEs": 4523,
  "flaggedJEs": 892,
  "avgAmount": 35723
}
```

**GET /je/risk-indicators**
Get common risk indicators

Response:
```json
{
  "indicators": [
    {
      "indicator": "Late Night Postings (after 10 PM)",
      "count": 234
    }
  ]
}
```

### Anomaly Detection Endpoints

**GET /anomalies**
Get detected anomalies

Query Parameters:
- `method` (optional): Filter by detection method
- `min_score` (default: 0.0): Minimum anomaly score (0.0-1.0)

Response:
```json
{
  "anomalies": [
    {
      "id": "1",
      "je_id": "JE-2025-1234",
      "date": "2025-11-06",
      "amount": 999999,
      "user": "alee",
      "account": "Goodwill",
      "anomaly_score": 0.95,
      "method": "Isolation Forest",
      "reasons": ["Unusual amount", "Rare account", "Time anomaly"]
    }
  ],
  "total": 267
}
```

**GET /anomalies/metrics**
Get anomaly detection metrics

Response:
```json
{
  "totalAnomalies": 267,
  "highRisk": 89,
  "mediumRisk": 123,
  "avgScore": 0.72
}
```

**GET /anomalies/methods**
Get available detection methods

Response:
```json
{
  "methods": [
    {
      "method": "Isolation Forest",
      "description": "Identifies isolated data points in multi-dimensional space",
      "detected": 98
    }
  ]
}
```

**POST /anomalies/run/{method}**
Run anomaly detection with specified method

Path Parameters:
- `method`: isolation_forest, zscore, or benford

Response:
```json
{
  "method": "isolation_forest",
  "detected": 98,
  "status": "completed",
  "message": "Detected 98 anomalies using isolation_forest"
}
```

### OTC/PTP Endpoints

**GET /otc-ptp/otc/metrics**
Get Order-to-Cash metrics

Response:
```json
{
  "dso": 42,
  "totalAR": 156000000,
  "overdueInvoices": 234,
  "collectionRate": 94.5,
  "trend": [...]
}
```

**GET /otc-ptp/ptp/metrics**
Get Procure-to-Pay metrics

Response:
```json
{
  "dpo": 38,
  "totalAP": 89000000,
  "earlyPayments": 567,
  "vendorCount": 3421,
  "trend": [...]
}
```

**GET /otc-ptp/vendors/top**
Get top vendors by spend

Query Parameters:
- `limit` (default: 5): Number of vendors to return

Response:
```json
{
  "vendors": [
    {
      "vendor": "Tech Solutions Inc",
      "spend": 12500000,
      "invoices": 156
    }
  ]
}
```

**GET /otc-ptp/duplicates**
Get potential duplicate invoices

Response:
```json
{
  "duplicates": [
    {
      "id": 1,
      "invoice1": "INV-2025-5678",
      "invoice2": "INV-2025-5689",
      "vendor": "Tech Solutions Inc",
      "amount": 50000,
      "date": "2025-11-05",
      "status": "Under Review"
    }
  ]
}
```

### Admin Endpoints

**POST /admin/upload**
Upload CSV data file

Request:
- `Content-Type: multipart/form-data`
- `file`: CSV file

Response:
```json
{
  "filename": "journal_entries.csv",
  "size": 12345,
  "status": "processed",
  "message": "Successfully uploaded journal_entries.csv"
}
```

**GET /admin/data-dictionary**
Get data dictionary information

Response:
```json
{
  "tables": [
    {
      "table": "journal_entries",
      "fields": "je_id, je_line_id, date, period...",
      "description": "All journal entry transactions...",
      "records": 12847
    }
  ]
}
```

**POST /admin/refresh**
Refresh all data and re-run tests

Response:
```json
{
  "status": "completed",
  "message": "Data refreshed and tests completed",
  "duration": "45 seconds"
}
```

**POST /admin/run-tests**
Run all data quality and control tests

Response:
```json
{
  "status": "completed",
  "message": "All tests completed successfully",
  "testsRun": 25,
  "testsPassed": 18,
  "testsFailed": 7
}
```

## Error Responses

All endpoints return standard HTTP status codes:

- 200: Success
- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error

Error response format:
```json
{
  "detail": "Error message description"
}
```

## Rate Limiting

No rate limiting in demo version. Production should implement rate limiting.

## Pagination

Endpoints that return lists support pagination:

Query Parameters:
- `page`: Page number (1-indexed)
- `limit`: Results per page

Response includes:
```json
{
  "data": [...],
  "total": 1000,
  "page": 1,
  "limit": 50
}
```

## Filtering

Many endpoints support filtering via query parameters. Check individual endpoint documentation for available filters.

## Testing the API

Using curl:
```bash
curl http://localhost:8000/kpi/overview
curl http://localhost:8000/dq/issues?table=journal_entries
curl -X POST http://localhost:8000/anomalies/run/isolation_forest
```

Using Python:
```python
import requests

response = requests.get('http://localhost:8000/kpi/overview')
data = response.json()
print(data)
```

Using JavaScript:
```javascript
const response = await fetch('http://localhost:8000/kpi/overview');
const data = await response.json();
console.log(data);
```
