# Installation & Verification Checklist

Complete checklist to ensure the Audit Analytics Dashboard is properly set up.

## Pre-Installation Checks

### System Requirements
- [ ] Operating System: macOS, Windows, or Linux
- [ ] Node.js 18.0.0 or later installed
- [ ] Python 3.10.0 or later installed
- [ ] npm 9.0.0 or later installed
- [ ] At least 500MB free disk space
- [ ] Internet connection for dependency installation

### Verify Installations
```bash
Check Node.js
node --version
Expected: v18.x.x or higher

Check Python
python3 --version
Expected: Python 3.10.x or higher

Check npm
npm --version
Expected: 9.x.x or higher

Check pip
pip3 --version
Expected: pip 23.x.x or higher
```

## Installation Steps

### Step 1: Navigate to Project
```bash
cd "/Users/prasanthkumar/Desktop/audit analytics"
```
- [ ] Successfully navigated to project directory
- [ ] Can see package.json file
- [ ] Can see backend/ directory

### Step 2: Install Frontend Dependencies
```bash
npm install
```
Expected output:
```
added XXX packages in XXs
```

Verify:
- [ ] node_modules/ directory created
- [ ] package-lock.json created/updated
- [ ] No error messages in console
- [ ] Installation completed successfully

Common issues:
- If "EACCES" error: `sudo npm install --unsafe-perm`
- If network error: Check internet connection
- If version mismatch: Update Node.js

### Step 3: Install Backend Dependencies
```bash
cd backend
pip3 install -r requirements.txt
cd ..
```

Expected output:
```
Successfully installed fastapi-0.115.0 uvicorn-0.31.0 ...
```

Verify:
- [ ] All packages installed without errors
- [ ] No "ModuleNotFoundError" messages
- [ ] Can import fastapi: `python3 -c "import fastapi"`

Common issues:
- If permission error: Use `pip3 install --user -r requirements.txt`
- If compilation error: Install build tools
- If version conflict: Create virtual environment

## Server Startup Checks

### Backend Server

Start command:
```bash
cd backend
python3 -m uvicorn main:app --reload --port 8000
```

Expected output:
```
INFO:     Will watch for changes in these directories: [...]
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [...]
INFO:     Started server process [...]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

Verify:
- [ ] Server starts without errors
- [ ] No "Address already in use" error
- [ ] No import errors
- [ ] Shows "Application startup complete"

Test endpoints:
```bash
Terminal 2:

Root endpoint
curl http://localhost:8000
Expected: {"message": "Audit Analytics API", "version": "1.0.0", "status": "operational"}

Health check
curl http://localhost:8000/health
Expected: {"status": "healthy"}

KPI endpoint
curl http://localhost:8000/kpi/overview
Expected: JSON with totalJEs, totalAmount, etc.
```

Verification checklist:
- [ ] Root endpoint returns JSON
- [ ] Health endpoint returns "healthy"
- [ ] KPI endpoint returns data
- [ ] No 404 or 500 errors

### Frontend Server

Start command (in new terminal):
```bash
npm run dev
```

Expected output:
```
  ▲ Next.js 15.0.3
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Starting...
 ✓ Ready in XXXms
```

Verify:
- [ ] Server starts on port 3000
- [ ] Shows "Ready in XXXms"
- [ ] No compilation errors
- [ ] No module not found errors

## Browser Verification

### Homepage (Overview)
Open: http://localhost:3000

Visual checks:
- [ ] Page loads completely
- [ ] Sidebar visible on left
- [ ] Header visible at top
- [ ] "Audit Analytics Overview" title visible
- [ ] 4 KPI cards displayed
- [ ] Charts render correctly
- [ ] No JavaScript errors in console (F12)

Expected KPI values:
- [ ] Total Journal Entries: 12,847
- [ ] Total Amount: $458.9M
- [ ] Active Suppliers: 3,421
- [ ] Risk Score: 72

### Navigation Test
Click through each menu item:

1. **Overview** (/)
   - [ ] Page loads
   - [ ] Charts visible
   - [ ] KPIs display

2. **Data Quality** (/data-quality)
   - [ ] Completeness: 94.2%
   - [ ] Bar chart visible
   - [ ] Issues table populated

3. **Controls Testing** (/controls)
   - [ ] Pass rate: 73.3%
   - [ ] Control results table
   - [ ] Trend chart visible

4. **Journal Entries** (/journal-entries)
   - [ ] Filter inputs work
   - [ ] JE table populated
   - [ ] Flags display

5. **Anomaly Detection** (/anomalies)
   - [ ] Scatter plot renders
   - [ ] Anomalies table visible
   - [ ] Scores display

6. **OTC / PTP** (/otc-ptp)
   - [ ] DSO and DPO metrics
   - [ ] Line charts visible
   - [ ] Vendor list populated

7. **Admin** (/admin)
   - [ ] Upload interface visible
   - [ ] Data dictionary table
   - [ ] Action buttons work

### Interaction Tests

On any dashboard:
- [ ] Hover effects work on cards
- [ ] Chart tooltips appear on hover
- [ ] Tables are scrollable
- [ ] Responsive on window resize
- [ ] No layout breaking

## API Documentation Check

Open: http://localhost:8000/docs

Verify:
- [ ] Swagger UI loads
- [ ] All endpoints listed
- [ ] Can expand endpoint details
- [ ] "Try it out" buttons work

Test an endpoint:
1. Find "/kpi/overview"
2. Click "Try it out"
3. Click "Execute"
4. Check Response:
   - [ ] Status: 200
   - [ ] Response body contains data
   - [ ] No error messages

## Performance Checks

### Load Times
- [ ] Homepage loads in <3 seconds
- [ ] Page transitions <500ms
- [ ] API responses <200ms
- [ ] Charts render <500ms

### Console Checks
Open browser DevTools (F12):

Console tab:
- [ ] No red errors
- [ ] No failed network requests
- [ ] No CORS errors

Network tab:
- [ ] All resources load (200 status)
- [ ] API calls succeed
- [ ] No 404 errors

## Sample Data Verification

Check sample data files exist:
```bash
ls -la sample-data/
```

Should show:
- [ ] journal_entries.csv
- [ ] chart_of_accounts.csv
- [ ] vendors.csv
- [ ] invoices.csv
- [ ] users.csv

Verify content:
```bash
head -n 3 sample-data/journal_entries.csv
```

Should show header + 2 data rows

## Documentation Verification

Check all documentation files exist:
```bash
ls -la *.md
```

Should include:
- [ ] README.md
- [ ] QUICKSTART.md
- [ ] API_DOCUMENTATION.md
- [ ] DEPLOYMENT.md
- [ ] TECHNICAL_DETAILS.md
- [ ] PROJECT_SUMMARY.md
- [ ] FILE_INDEX.md
- [ ] QUICK_REFERENCE.md
- [ ] INSTALLATION_CHECKLIST.md (this file)

## Startup Scripts Verification

### Mac/Linux
```bash
chmod +x start.sh
./start.sh
```

Should:
- [ ] Check Node.js installed
- [ ] Check Python installed
- [ ] Start backend
- [ ] Start frontend
- [ ] Show access URLs

### Windows
```cmd
start.bat
```

Should:
- [ ] Check installations
- [ ] Start both servers
- [ ] Show URLs

## Final Verification Tests

### End-to-End Test 1: View KPIs
1. Start both servers
2. Open http://localhost:3000
3. Verify 4 KPI cards show data
4. **Result**: [ ] PASS / [ ] FAIL

### End-to-End Test 2: Navigate Pages
1. Click each sidebar item
2. Verify each page loads
3. Check data displays
4. **Result**: [ ] PASS / [ ] FAIL

### End-to-End Test 3: API Call
1. Open browser console (F12)
2. Enter: `fetch('http://localhost:8000/kpi/overview').then(r=>r.json()).then(console.log)`
3. Verify data prints
4. **Result**: [ ] PASS / [ ] FAIL

### End-to-End Test 4: Chart Interaction
1. Hover over any chart
2. Verify tooltip appears
3. Verify data displays
4. **Result**: [ ] PASS / [ ] FAIL

## Issue Resolution

### Backend Won't Start

**Error: "Address already in use"**
```bash
kill $(lsof -ti:8000)
```

**Error: "ModuleNotFoundError"**
```bash
cd backend
pip3 install -r requirements.txt
```

**Error: "No module named 'uvicorn'"**
```bash
pip3 install uvicorn[standard]
```

### Frontend Won't Start

**Error: "Port 3000 in use"**
```bash
kill $(lsof -ti:3000)
```

**Error: "Cannot find module"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error: "TypeScript errors"**
```bash
npm run dev
(TypeScript will compile and fix on dev server start)
```

### CORS Errors

**Error: "CORS policy blocked"**
- [ ] Check backend is running on port 8000
- [ ] Check frontend is running on port 3000
- [ ] Verify CORS middleware in backend/main.py

### Data Not Displaying

**Charts show empty**
- [ ] Check browser console for errors
- [ ] Verify API response in Network tab
- [ ] Check backend logs for errors

## Production Readiness Checks

Before deploying to production:

### Code Quality
- [ ] No console.log in production code
- [ ] No hardcoded secrets
- [ ] Environment variables configured
- [ ] Error handling implemented
- [ ] Loading states implemented

### Security
- [ ] CORS configured for production domain
- [ ] Environment variables not committed
- [ ] SQL injection prevention
- [ ] Input validation

### Performance
- [ ] Images optimized
- [ ] Code splitting enabled
- [ ] Lazy loading implemented
- [ ] Caching configured

### Documentation
- [ ] README updated
- [ ] API docs complete
- [ ] Deployment guide ready
- [ ] Environment variables documented

## Completion Checklist

### Installation Complete
- [ ] All dependencies installed
- [ ] Backend starts successfully
- [ ] Frontend starts successfully
- [ ] All pages accessible

### Functionality Verified
- [ ] All 7 dashboards work
- [ ] API endpoints respond
- [ ] Charts render correctly
- [ ] Data displays properly

### Ready for Development
- [ ] Hot reload works
- [ ] Console shows no errors
- [ ] Can make changes and see results
- [ ] Documentation accessible

### Ready for Production
- [ ] Build succeeds
- [ ] Environment configured
- [ ] Deployment guide reviewed
- [ ] Monitoring setup planned

## Success Criteria

You can mark the installation as SUCCESSFUL when:

1. ✅ Both servers start without errors
2. ✅ Homepage loads at http://localhost:3000
3. ✅ All 7 pages are accessible
4. ✅ API docs load at http://localhost:8000/docs
5. ✅ Charts render correctly
6. ✅ No console errors
7. ✅ Can navigate between pages
8. ✅ KPIs display correct values

## Next Steps After Verification

1. **Explore Features**
   - [ ] Review each dashboard
   - [ ] Test all filters
   - [ ] Interact with charts

2. **Customize**
   - [ ] Change color scheme
   - [ ] Add new components
   - [ ] Modify data

3. **Deploy**
   - [ ] Follow DEPLOYMENT.md
   - [ ] Setup production database
   - [ ] Configure environment variables

4. **Share**
   - [ ] Add to portfolio
   - [ ] Share live demo
   - [ ] Write about features

---

**Installation Status**: [ ] VERIFIED ✅

**Date Verified**: _______________

**Verified By**: _______________

**Notes**: _______________________________________________

_______________________________________________

_______________________________________________

---

Keep this checklist for troubleshooting and future reference!
