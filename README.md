# Audit Analytics Dashboard

A comprehensive audit analytics platform built with Next.js 15, TypeScript, Tailwind CSS, and FastAPI. Designed for audit and assurance teams to analyze general ledger data, perform control testing, detect anomalies, and monitor data quality.

## Features

### Core Capabilities
- Overview Dashboard with KPIs and trend analysis
- Data Quality monitoring with 10+ automated checks
- Controls Testing for SOX compliance and internal controls
- Journal Entry Testing with risk flag detection
- ML-powered Anomaly Detection (Isolation Forest, Z-Score, Benford's Law)
- Order-to-Cash and Procure-to-Pay analytics
- Admin panel for data management

### Technical Highlights
- Built with Next.js 15 and React 18
- TypeScript for type safety
- Tailwind CSS for modern, responsive design
- Recharts for interactive data visualizations
- FastAPI backend with RESTful APIs
- PostgreSQL database support

## Tech Stack

### Frontend
- Next.js 15.0.3
- React 18.3.1
- TypeScript 5.6.3
- Tailwind CSS 3.4.14
- TanStack Table 8.20.5
- Recharts 2.12.7
- Lucide React (icons)
- Zustand (state management)

### Backend
- FastAPI 0.115.0
- Python 3.10+
- Uvicorn (ASGI server)
- Pandas for data processing
- Scikit-learn for ML algorithms
- SQLAlchemy for database ORM
- PostgreSQL 14+

## Project Structure

```
audit-analytics/
├── app/                          # Next.js 15 App Router
│   ├── layout.tsx               # Root layout with sidebar
│   ├── page.tsx                 # Overview dashboard
│   ├── data-quality/            # Data quality page
│   ├── controls/                # Controls testing page
│   ├── journal-entries/         # JE testing page
│   ├── anomalies/               # Anomaly detection page
│   ├── otc-ptp/                 # OTC/PTP analytics page
│   └── admin/                   # Admin panel
├── components/
│   ├── layout/                  # Layout components
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── ui/                      # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── KPICard.tsx
│   │   ├── Badge.tsx
│   │   └── Button.tsx
│   └── dashboard/               # Dashboard-specific components
│       ├── Overview.tsx
│       ├── DataQualityDashboard.tsx
│       ├── ControlsTestingDashboard.tsx
│       ├── JournalEntryDashboard.tsx
│       ├── AnomalyDetectionDashboard.tsx
│       ├── OTCPTPDashboard.tsx
│       └── AdminDashboard.tsx
├── backend/
│   ├── main.py                  # FastAPI application
│   ├── routers/                 # API route handlers
│   │   ├── kpi.py
│   │   ├── data_quality.py
│   │   ├── controls.py
│   │   ├── journal_entries.py
│   │   ├── anomalies.py
│   │   ├── otc_ptp.py
│   │   └── admin.py
│   └── requirements.txt
├── sample-data/                 # Sample CSV files
│   ├── journal_entries.csv
│   ├── chart_of_accounts.csv
│   ├── vendors.csv
│   ├── invoices.csv
│   └── users.csv
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- PostgreSQL 14+ (optional for production)

### Installation

1. Clone the repository and navigate to the project:
```bash
cd "audit analytics"
```

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
cd ..
```

### Running the Application

#### Development Mode

1. Start the backend server:
```bash
npm run backend
```
The API will be available at http://localhost:8000

2. In a new terminal, start the frontend:
```bash
npm run dev
```
The application will be available at http://localhost:3000

#### Production Build

```bash
npm run build
npm start
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Key API Endpoints

**KPIs**
- GET `/kpi/overview` - Get overview dashboard KPIs

**Data Quality**
- GET `/dq/metrics` - Get data quality metrics
- GET `/dq/issues` - Get data quality issues
- GET `/dq/tests` - Get test results

**Controls Testing**
- GET `/controls/results` - Get control test results

**Journal Entries**
- GET `/je` - Get journal entries with filters
- GET `/je/metrics` - Get JE metrics
- GET `/je/risk-indicators` - Get risk indicators

**Anomaly Detection**
- GET `/anomalies` - Get detected anomalies
- GET `/anomalies/metrics` - Get anomaly metrics
- POST `/anomalies/run/{method}` - Run anomaly detection

**OTC/PTP**
- GET `/otc-ptp/otc/metrics` - Get Order-to-Cash metrics
- GET `/otc-ptp/ptp/metrics` - Get Procure-to-Pay metrics
- GET `/otc-ptp/vendors/top` - Get top vendors
- GET `/otc-ptp/duplicates` - Get duplicate invoices

**Admin**
- POST `/admin/upload` - Upload CSV data
- GET `/admin/data-dictionary` - Get data dictionary
- POST `/admin/refresh` - Refresh all data
- POST `/admin/run-tests` - Run all tests

## Data Quality Checks

The platform includes 10+ automated data quality checks:

1. Null Value Check - Identifies missing required fields
2. Data Type Validation - Ensures correct data types
3. Range Validation - Checks values within expected ranges
4. Foreign Key Integrity - Validates referential integrity
5. Duplicate Detection - Identifies duplicate records
6. Format Validation - Validates field formats (dates, IDs, etc.)
7. Balance Check - Ensures debits equal credits
8. Date Consistency - Validates date logic
9. Orphan Records - Finds records without parents
10. Completeness Score - Overall data completeness percentage

## Controls Testing

The platform tests 10+ internal controls:

1. Segregation of Duties - Preparer ≠ Approver
2. 3-Way Match - PO + Receipt + Invoice matching
3. Business Hours Posting - Transactions during work hours
4. Weekend Posting Review - Weekend activity monitoring
5. EOY Posting Spike - Period-end manipulation detection
6. Manual JE Review - Manager approval requirement
7. Amount Threshold Authorization - CFO approval for high values
8. Account Reconciliation - Monthly reconciliation tracking
9. Duplicate Payment Check - Prevent duplicate vendor payments
10. Vendor Master Data - Complete vendor information

## Anomaly Detection Methods

### Isolation Forest
Identifies isolated data points in multi-dimensional space (amount, time, user, account).

### Z-Score Analysis
Statistical outlier detection using standard deviations. Flags transactions >3σ from mean.

### Benford's Law
First-digit distribution analysis. Natural data follows specific patterns.

## Sample Data

Sample CSV files are included in the `sample-data/` directory:

- `journal_entries.csv` - Journal entry transactions
- `chart_of_accounts.csv` - GL account master
- `vendors.csv` - Vendor master data
- `invoices.csv` - Purchase invoices
- `users.csv` - System users

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/audit_analytics
```

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables
4. Deploy

### Backend (Render/Fly.io)

1. Create new web service
2. Set Python environment
3. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Configure environment variables
5. Deploy

### Database (Neon/Supabase)

1. Create PostgreSQL database
2. Update `DATABASE_URL` in environment variables
3. Run migrations

## Key Features for ATS/Portfolio

- 15+ data quality and control tests implemented
- ML-powered anomaly detection with multiple algorithms
- Real-time interactive dashboards with Recharts
- RESTful API with comprehensive documentation
- Type-safe codebase with TypeScript
- Modern responsive UI with Tailwind CSS
- Production-ready architecture
- Sample data and complete documentation

## Performance Considerations

- Server-side rendering with Next.js 15
- Optimized chart rendering with Recharts
- API response caching
- Database query optimization
- Lazy loading for large datasets

## Security Features

- CORS configuration
- Input validation
- SQL injection prevention
- File upload validation
- Environment variable security

## Future Enhancements

- Real-time data streaming
- Advanced ML models (Random Forest, XGBoost)
- Integration with ERP systems (SAP, Oracle)
- Email alerts for critical findings
- PDF report generation
- Multi-tenant architecture
- Role-based access control (RBAC)
- Audit trail logging

## License

MIT License - feel free to use for your portfolio

## Support

For questions or issues, please create an issue in the repository.

---

Built with modern technologies for audit analytics excellence.
