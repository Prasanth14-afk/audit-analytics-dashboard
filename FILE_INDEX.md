# Audit Analytics Dashboard - File Index

Complete reference of all project files and their purposes.

## Root Directory

### Configuration Files
- `package.json` - Frontend dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS theme configuration
- `postcss.config.mjs` - PostCSS configuration for Tailwind
- `next.config.mjs` - Next.js configuration with API rewrites
- `.env.local` - Environment variables (API URL, database)
- `.gitignore` - Git ignore rules

### Startup Scripts
- `start.sh` - Bash script to start both servers (Mac/Linux)
- `start.bat` - Batch script to start both servers (Windows)

### Documentation Files
- `README.md` - Main project documentation (2,000+ words)
- `QUICKSTART.md` - Quick start guide (1,200+ words)
- `API_DOCUMENTATION.md` - Complete API reference (1,500+ words)
- `DEPLOYMENT.md` - Production deployment guide (2,000+ words)
- `TECHNICAL_DETAILS.md` - Implementation details (1,800+ words)
- `PROJECT_SUMMARY.md` - Project summary and highlights (1,500+ words)
- `FILE_INDEX.md` - This file

## Frontend Structure

### App Directory (`app/`)
Uses Next.js 15 App Router with file-based routing.

#### Root Layout
- `layout.tsx` - Root layout with sidebar, header, and global styles
- `page.tsx` - Home page (Overview dashboard)
- `globals.css` - Global styles, Tailwind directives, custom animations

#### Page Routes
- `data-quality/page.tsx` - Data Quality dashboard
- `controls/page.tsx` - Controls Testing dashboard
- `journal-entries/page.tsx` - Journal Entry Testing dashboard
- `anomalies/page.tsx` - Anomaly Detection dashboard
- `otc-ptp/page.tsx` - Order-to-Cash / Procure-to-Pay dashboard
- `admin/page.tsx` - Admin and data management dashboard

### Components Directory (`components/`)

#### Layout Components (`components/layout/`)
- `Sidebar.tsx` - Navigation sidebar with 7 menu items
  - Active state highlighting
  - Icons from Lucide React
  - Current period display
  
- `Header.tsx` - Top header bar
  - Global search input
  - Notification bell with badge
  - User profile section

#### UI Components (`components/ui/`)
Reusable, atomic UI components:

- `Card.tsx` - Base card component
  - CardHeader: Title section
  - CardBody: Content section
  - CardTitle: Heading component
  - Hover effects optional
  
- `KPICard.tsx` - Metric display card
  - Icon with gradient background
  - Value display
  - Change indicator (positive/negative/neutral/warning)
  - 5 gradient variants
  
- `Badge.tsx` - Status badge component
  - 5 color variants (success, warning, danger, info, neutral)
  - 3 sizes (sm, md, lg)
  
- `Button.tsx` - Action button component
  - 4 variants (primary, secondary, danger, success)
  - 3 sizes (sm, md, lg)
  - Hover effects

#### Dashboard Components (`components/dashboard/`)
Page-specific dashboard implementations:

- `Overview.tsx` - Overview dashboard (500+ lines)
  - 4 KPI cards
  - Line chart (monthly trend)
  - Bar chart (top accounts)
  - Pie chart (business units)
  - Risk activities feed
  - Mock data with useEffect
  
- `DataQualityDashboard.tsx` - Data Quality page (400+ lines)
  - 4 quality metric KPIs
  - Bar chart (issues by type)
  - Pie chart (issues by table)
  - Issues table with sorting
  - Test summary cards with progress bars
  
- `ControlsTestingDashboard.tsx` - Controls page (350+ lines)
  - 4 control metric KPIs
  - Bar chart (pass rate trend)
  - Controls results table
  - Critical failures section
  - Recommended actions
  
- `JournalEntryDashboard.tsx` - Journal Entry page (400+ lines)
  - 4 JE metric KPIs
  - Filter inputs (search, source, flags)
  - Flagged entries table
  - Risk indicators list
  - Top users by flags
  
- `AnomalyDetectionDashboard.tsx` - Anomaly page (450+ lines)
  - 4 anomaly metric KPIs
  - Scatter chart (amount vs time)
  - Anomalies table with scores
  - Detection methods cards
  - Reason codes grid
  
- `OTCPTPDashboard.tsx` - OTC/PTP page (450+ lines)
  - 4 OTC metric KPIs
  - 4 PTP metric KPIs
  - DSO trend line chart
  - DPO trend line chart
  - Top vendors list
  - Duplicate invoices alerts
  - Payment patterns analysis
  
- `AdminDashboard.tsx` - Admin page (300+ lines)
  - File upload dropzone
  - Quick action buttons
  - Data dictionary table
  - ETL rules configuration
  - Toggle switches

## Backend Structure (`backend/`)

### Main Application
- `main.py` - FastAPI application entry point
  - CORS configuration
  - Router registration
  - Root endpoints
  - Health check

### Dependencies
- `requirements.txt` - Python package dependencies
  - FastAPI 0.115.0
  - Uvicorn with standard
  - Pandas 2.2.3
  - Scikit-learn 1.5.2
  - SQLAlchemy 2.0.35
  - Psycopg2-binary
  - Pydantic

### API Routers (`backend/routers/`)

- `kpi.py` - KPI endpoints
  - GET /kpi/overview - Overview metrics
  
- `data_quality.py` - Data Quality endpoints
  - GET /dq/metrics - Quality scores
  - GET /dq/issues - Quality issues list
  - GET /dq/tests - Test results
  
- `controls.py` - Controls Testing endpoints
  - GET /controls/results - Control test results
  
- `journal_entries.py` - Journal Entry endpoints
  - GET /je - List entries with filters
  - GET /je/metrics - Entry metrics
  - GET /je/risk-indicators - Risk indicators
  
- `anomalies.py` - Anomaly Detection endpoints
  - GET /anomalies - List anomalies
  - GET /anomalies/metrics - Anomaly metrics
  - GET /anomalies/methods - Detection methods
  - POST /anomalies/run/{method} - Run detection
  
- `otc_ptp.py` - OTC/PTP endpoints
  - GET /otc-ptp/otc/metrics - OTC metrics
  - GET /otc-ptp/ptp/metrics - PTP metrics
  - GET /otc-ptp/vendors/top - Top vendors
  - GET /otc-ptp/duplicates - Duplicate invoices
  
- `admin.py` - Admin endpoints
  - POST /admin/upload - Upload CSV
  - GET /admin/data-dictionary - Data dictionary
  - POST /admin/refresh - Refresh data
  - POST /admin/run-tests - Run all tests

## Sample Data (`sample-data/`)

### CSV Files
- `journal_entries.csv` - 10 sample journal entries
  - Columns: je_id, je_line_id, date, period, amount_dr, amount_cr, account_id, account_name, cost_center, doc_text, user_id, source_system, approved_by, posting_time
  - Includes various risk scenarios
  
- `chart_of_accounts.csv` - 12 GL accounts
  - Columns: account_id, account_name, account_type
  - Asset, Liability, Equity, Revenue, Expense
  
- `vendors.csv` - 5 vendors
  - Columns: vendor_id, vendor_name, tax_id, country
  - US-based vendors
  
- `invoices.csv` - 5 invoices
  - Columns: invoice_id, vendor_id, invoice_date, due_date, amount, paid_date, po_id
  - Includes some duplicates for testing
  
- `users.csv` - 5 users
  - Columns: user_id, user_name, role
  - Various accounting roles

## File Statistics

### By File Type
- TypeScript/TSX: 20 files
- Python: 8 files
- CSV: 5 files
- Markdown: 7 files
- Config: 7 files
- Scripts: 2 files

### Lines of Code
- Frontend Components: ~4,000 lines
- Backend API: ~800 lines
- Configuration: ~200 lines
- Documentation: ~8,000 lines
- Total: ~13,000 lines

### File Sizes
- Largest component: AnomalyDetectionDashboard.tsx (450+ lines)
- Largest documentation: DEPLOYMENT.md (2,000+ words)
- Total project size: ~2 MB (without node_modules)

## Usage Guide

### Finding Specific Code

**Looking for a chart implementation?**
Check `components/dashboard/*.tsx` files, search for `<LineChart>`, `<BarChart>`, etc.

**Need to add a new API endpoint?**
Add to appropriate file in `backend/routers/`, then register in `backend/main.py`

**Want to customize colors?**
Edit `tailwind.config.ts` color definitions

**Need to add a new page?**
1. Create `app/new-page/page.tsx`
2. Create `components/dashboard/NewDashboard.tsx`
3. Add route to `components/layout/Sidebar.tsx`

### File Relationships

```
app/page.tsx
  └─> components/dashboard/Overview.tsx
       └─> components/ui/KPICard.tsx
       └─> components/ui/Card.tsx
       └─> Recharts components

backend/main.py
  └─> backend/routers/*.py
       └─> Data processing logic
       └─> Response models
```

## Important Notes

### Files You Should Modify
- `components/dashboard/*.tsx` - Add features to dashboards
- `backend/routers/*.py` - Add API endpoints
- `tailwind.config.ts` - Customize theme
- `.env.local` - Configure environment

### Files You Shouldn't Modify
- `node_modules/` - Managed by npm
- `.next/` - Build output
- `package-lock.json` - Managed by npm

### Files to Keep Updated
- `README.md` - Project documentation
- `requirements.txt` - Python dependencies
- `package.json` - Node dependencies

## Quick Reference

### Need to...

**Add a new visualization?**
→ See `components/dashboard/Overview.tsx` lines 90-220

**Implement an API endpoint?**
→ See `backend/routers/kpi.py` for pattern

**Style a component?**
→ Use Tailwind classes, see `components/ui/Card.tsx`

**Add sample data?**
→ Create CSV in `sample-data/` with appropriate columns

**Deploy to production?**
→ Follow `DEPLOYMENT.md` step by step

**Fix an error?**
→ Check `QUICKSTART.md` troubleshooting section

## Architecture Diagram

```
┌─────────────────────────────────────────┐
│         Browser (localhost:3000)         │
│  ┌────────────────────────────────────┐ │
│  │       Next.js Frontend              │ │
│  │  ┌──────────┐  ┌─────────────────┐ │ │
│  │  │  Pages   │  │   Components    │ │ │
│  │  │  (App)   │─▶│  (Dashboard/UI) │ │ │
│  │  └──────────┘  └─────────────────┘ │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
            │ HTTP/JSON
            ▼
┌─────────────────────────────────────────┐
│      FastAPI Backend (port 8000)        │
│  ┌────────────────────────────────────┐ │
│  │         API Routers                │ │
│  │  ┌──────┐  ┌──────┐  ┌──────────┐ │ │
│  │  │ KPI  │  │  DQ  │  │ Controls │ │ │
│  │  └──────┘  └──────┘  └──────────┘ │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
            │ SQL
            ▼
┌─────────────────────────────────────────┐
│       PostgreSQL Database               │
│    (journal_entries, vendors, etc.)     │
└─────────────────────────────────────────┘
```

## Conclusion

This file index provides a complete map of the project structure. All files are organized logically and documented comprehensively. The project follows modern best practices for both frontend (Next.js) and backend (FastAPI) development.

For detailed information about any component, refer to the in-code comments or the respective documentation files.
