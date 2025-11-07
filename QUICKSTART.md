# Quick Start Guide

Get the Audit Analytics Dashboard running in 5 minutes.

## Prerequisites Check

Before starting, ensure you have:
- Node.js 18 or later
- Python 3.10 or later
- npm or yarn
- Terminal/Command Prompt

Check versions:
```bash
node --version
python3 --version
npm --version
```

## Installation Steps

### 1. Navigate to Project
```bash
cd "/Users/prasanthkumar/Desktop/audit analytics"
```

### 2. Install Frontend Dependencies
```bash
npm install
```

This will install:
- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Recharts for charts
- All other dependencies

Expected output: `added XXX packages`

### 3. Install Backend Dependencies
```bash
cd backend
pip3 install -r requirements.txt
cd ..
```

This will install:
- FastAPI
- Uvicorn
- Pandas
- Scikit-learn
- All Python dependencies

Expected output: `Successfully installed...`

## Running the Application

### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
python3 -m uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
- Local:        http://localhost:3000
```

### Option 2: Using Package Scripts

Backend:
```bash
npm run backend
```

Frontend:
```bash
npm run dev
```

## Accessing the Application

1. Open your browser
2. Navigate to: http://localhost:3000
3. You should see the Audit Analytics Dashboard

## Verify Everything Works

### Check Frontend
- Navigate to http://localhost:3000
- You should see the Overview dashboard
- Click through different pages in the sidebar

### Check Backend
- Navigate to http://localhost:8000
- You should see: `{"message": "Audit Analytics API", "version": "1.0.0", "status": "operational"}`
- Check API docs: http://localhost:8000/docs

### Test an API Endpoint
Open a new terminal:
```bash
curl http://localhost:8000/kpi/overview
```

You should see JSON response with KPI data.

## Navigation Guide

### Main Pages

1. **Overview** (/)
   - Total journal entries: 12,847
   - Total amount: $458.9M
   - Risk score and trends

2. **Data Quality** (/data-quality)
   - Completeness: 94.2%
   - 487 issues identified
   - Quality test results

3. **Controls Testing** (/controls)
   - 15 controls tested
   - 73.3% pass rate
   - SoD violations, business hours checks

4. **Journal Entries** (/journal-entries)
   - Browse all entries
   - Filter by source, user, flags
   - Risk indicator analysis

5. **Anomaly Detection** (/anomalies)
   - 267 anomalies detected
   - ML-powered detection
   - Isolation Forest, Z-Score, Benford's Law

6. **OTC / PTP** (/otc-ptp)
   - DSO: 42 days
   - DPO: 38 days
   - Vendor analysis

7. **Admin** (/admin)
   - Upload CSV files
   - Data dictionary
   - Run tests

## Common Issues & Solutions

### Issue: Port 3000 already in use
**Solution:**
```bash
kill $(lsof -ti:3000)
npm run dev
```

### Issue: Port 8000 already in use
**Solution:**
```bash
kill $(lsof -ti:8000)
cd backend
python3 -m uvicorn main:app --reload --port 8000
```

### Issue: Module not found errors (Frontend)
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: No module named 'fastapi' (Backend)
**Solution:**
```bash
cd backend
pip3 install -r requirements.txt
```

### Issue: CORS errors
**Solution:** Make sure both frontend (3000) and backend (8000) are running.

### Issue: TypeScript errors
**Solution:** These are expected during installation. Run `npm run dev` and they'll resolve once dependencies are installed.

## Environment Variables

The project includes a `.env.local` file with default settings:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/audit_analytics
```

For production, update these values.

## Development Workflow

### Making Changes

**Frontend changes:**
1. Edit files in `app/` or `components/`
2. Save - Next.js will hot reload
3. Check browser for changes

**Backend changes:**
1. Edit files in `backend/`
2. Save - Uvicorn will auto-reload
3. Test API endpoint

### Adding New Pages

1. Create file in `app/new-page/page.tsx`
2. Add route to sidebar in `components/layout/Sidebar.tsx`
3. Create dashboard component in `components/dashboard/`

### Adding New API Endpoints

1. Add route in appropriate `backend/routers/` file
2. Test at http://localhost:8000/docs
3. Call from frontend using fetch or axios

## Sample Data

Sample data is included in `sample-data/` directory:
- `journal_entries.csv` - 10 sample entries
- `chart_of_accounts.csv` - 12 accounts
- `vendors.csv` - 5 vendors
- `invoices.csv` - 5 invoices
- `users.csv` - 5 users

To load into database (future):
```bash
psql $DATABASE_URL < sample-data/load_data.sql
```

## Project Structure

```
audit-analytics/
├── app/                    # Next.js pages
├── components/            # React components
│   ├── layout/           # Sidebar, Header
│   ├── ui/               # Reusable UI
│   └── dashboard/        # Page components
├── backend/              # FastAPI backend
│   ├── main.py          # App entry
│   └── routers/         # API routes
├── sample-data/         # CSV files
└── README.md           # Documentation
```

## Next Steps

1. Explore all dashboard pages
2. Check out the API documentation at http://localhost:8000/docs
3. Modify sample data to test different scenarios
4. Customize the color scheme in `tailwind.config.ts`
5. Add authentication (NextAuth.js)
6. Connect to real database
7. Deploy to production (see DEPLOYMENT.md)

## Learning Resources

### Next.js
- Documentation: https://nextjs.org/docs
- Learn Next.js: https://nextjs.org/learn

### FastAPI
- Documentation: https://fastapi.tiangolo.com
- Tutorial: https://fastapi.tiangolo.com/tutorial

### Tailwind CSS
- Documentation: https://tailwindcss.com/docs
- Cheat Sheet: https://nerdcave.com/tailwind-cheat-sheet

### Recharts
- Documentation: https://recharts.org
- Examples: https://recharts.org/en-US/examples

## Getting Help

- Check README.md for full documentation
- Check API_DOCUMENTATION.md for API details
- Check DEPLOYMENT.md for deployment guide
- Check TECHNICAL_DETAILS.md for implementation details

## Stopping the Servers

Press `Ctrl + C` in each terminal to stop the servers.

## Production Build

To test production build:
```bash
npm run build
npm start
```

Backend (production):
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Congratulations!

You now have a fully functional audit analytics dashboard running locally. 

Key features you can explore:
- 12,847 journal entries analyzed
- 10+ data quality checks
- 15 control tests
- 267 anomalies detected
- Interactive charts and visualizations
- RESTful API with Swagger docs

Happy auditing!
