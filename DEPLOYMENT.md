# Deployment Guide

Complete guide for deploying the Audit Analytics Dashboard to production.

## Architecture Overview

- Frontend: Next.js app (Vercel)
- Backend: FastAPI (Render/Fly.io/Railway)
- Database: PostgreSQL (Neon/Supabase/AWS RDS)

## Prerequisites

- Git repository (GitHub/GitLab)
- Vercel account (frontend)
- Render/Fly.io account (backend)
- Neon/Supabase account (database)

## Database Setup

### Option 1: Neon (Recommended)

1. Create account at neon.tech
2. Create new project
3. Copy connection string
4. Database is serverless and auto-scales

### Option 2: Supabase

1. Create account at supabase.com
2. Create new project
3. Go to Settings > Database
4. Copy connection string

### Option 3: Local PostgreSQL

```bash
Install PostgreSQL 14+
createdb audit_analytics
psql audit_analytics
```

### Database Schema

Run these SQL commands to create tables:

```sql
CREATE TABLE journal_entries (
  je_id VARCHAR(50),
  je_line_id INTEGER,
  date DATE,
  period VARCHAR(10),
  amount_dr DECIMAL(15,2),
  amount_cr DECIMAL(15,2),
  account_id VARCHAR(20),
  account_name VARCHAR(100),
  cost_center VARCHAR(20),
  doc_text TEXT,
  user_id VARCHAR(50),
  source_system VARCHAR(50),
  approved_by VARCHAR(50),
  posting_time TIMESTAMP,
  PRIMARY KEY (je_id, je_line_id)
);

CREATE TABLE chart_of_accounts (
  account_id VARCHAR(20) PRIMARY KEY,
  account_name VARCHAR(100),
  account_type VARCHAR(50)
);

CREATE TABLE vendors (
  vendor_id VARCHAR(20) PRIMARY KEY,
  vendor_name VARCHAR(100),
  tax_id VARCHAR(20),
  country VARCHAR(50)
);

CREATE TABLE invoices (
  invoice_id VARCHAR(50) PRIMARY KEY,
  vendor_id VARCHAR(20),
  invoice_date DATE,
  due_date DATE,
  amount DECIMAL(15,2),
  paid_date DATE,
  po_id VARCHAR(50),
  FOREIGN KEY (vendor_id) REFERENCES vendors(vendor_id)
);

CREATE TABLE users (
  user_id VARCHAR(50) PRIMARY KEY,
  user_name VARCHAR(100),
  role VARCHAR(50)
);
```

### Load Sample Data

```bash
cd sample-data

psql $DATABASE_URL -c "\COPY chart_of_accounts FROM 'chart_of_accounts.csv' CSV HEADER"
psql $DATABASE_URL -c "\COPY vendors FROM 'vendors.csv' CSV HEADER"
psql $DATABASE_URL -c "\COPY users FROM 'users.csv' CSV HEADER"
psql $DATABASE_URL -c "\COPY invoices FROM 'invoices.csv' CSV HEADER"
psql $DATABASE_URL -c "\COPY journal_entries FROM 'journal_entries.csv' CSV HEADER"
```

## Backend Deployment

### Option 1: Render

1. Go to render.com and sign in
2. Click "New +" > "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Name: audit-analytics-api
   - Environment: Python 3
   - Build Command: `cd backend && pip install -r requirements.txt`
   - Start Command: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Instance Type: Free (or Starter for production)

5. Add Environment Variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `PYTHON_VERSION`: 3.11

6. Click "Create Web Service"

### Option 2: Fly.io

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Login:
```bash
fly auth login
```

3. Create `backend/fly.toml`:
```toml
app = "audit-analytics-api"

[build]
  builder = "paketobuildpacks/builder:base"

[env]
  PORT = "8000"

[[services]]
  http_checks = []
  internal_port = 8000
  protocol = "tcp"

  [[services.ports]]
    force_https = true
    handlers = ["http"]
    port = 80

  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443
```

4. Deploy:
```bash
cd backend
fly launch
fly secrets set DATABASE_URL="your_connection_string"
fly deploy
```

### Option 3: Railway

1. Go to railway.app and sign in
2. Click "New Project" > "Deploy from GitHub repo"
3. Select your repository
4. Configure:
   - Root Directory: backend
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

5. Add Environment Variables:
   - `DATABASE_URL`: Your PostgreSQL connection string

6. Deploy

## Frontend Deployment

### Vercel (Recommended)

1. Go to vercel.com and sign in with GitHub
2. Click "Add New..." > "Project"
3. Import your repository
4. Configure:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next

5. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL (e.g., https://audit-analytics-api.onrender.com)
   - `DATABASE_URL`: Your PostgreSQL connection string (for future server-side features)

6. Click "Deploy"

### Manual Build

```bash
npm run build
npm start
```

Or using Docker:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t audit-analytics .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=https://your-api-url audit-analytics
```

## Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

### Backend
```env
DATABASE_URL=postgresql://user:password@host:port/database
CORS_ORIGINS=https://your-frontend-url.com
```

## Post-Deployment

### Verify Deployment

1. Check frontend: https://your-app.vercel.app
2. Check backend health: https://your-api-url.com/health
3. Check API docs: https://your-api-url.com/docs

### Update CORS

In `backend/main.py`, update allowed origins:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-app.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Performance Optimization

1. Enable caching in Next.js
2. Use CDN for static assets
3. Optimize database queries
4. Add Redis for API caching
5. Enable gzip compression

### Monitoring

1. Vercel Analytics (built-in)
2. Render/Fly.io Metrics (built-in)
3. Sentry for error tracking
4. LogRocket for session replay

### Security

1. Enable HTTPS (automatic on Vercel/Render)
2. Add authentication (NextAuth.js)
3. Implement rate limiting
4. Sanitize user inputs
5. Use environment variables for secrets
6. Enable CORS only for your domain

### Scaling

**Frontend (Vercel)**
- Automatic scaling
- Edge network distribution
- No configuration needed

**Backend (Render)**
- Upgrade to paid tier
- Add horizontal scaling
- Configure auto-scaling rules

**Database**
- Neon: Auto-scales serverless
- Supabase: Upgrade plan for more connections
- Add read replicas for high traffic

## CI/CD

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with:
          python-version: 3.11
      - run: cd backend && pip install -r requirements.txt
      - run: pytest backend/tests
```

## Troubleshooting

### Frontend Issues

Build fails:
```bash
npm ci --force
npm run build
```

Environment variables not working:
- Ensure they start with `NEXT_PUBLIC_`
- Redeploy after adding variables

### Backend Issues

Import errors:
```bash
cd backend
pip install -r requirements.txt
```

Database connection fails:
- Check connection string format
- Verify database is accessible
- Check firewall rules

### CORS Errors

Update `backend/main.py`:
```python
allow_origins=["https://your-actual-frontend-url.com"]
```

## Cost Estimates

### Free Tier
- Frontend: Vercel Free (100GB bandwidth)
- Backend: Render Free (750 hours/month, sleeps after inactivity)
- Database: Neon Free (0.5GB storage)
- Total: $0/month

### Production Tier
- Frontend: Vercel Pro ($20/month)
- Backend: Render Starter ($7/month)
- Database: Neon Pro ($19/month)
- Total: $46/month

## Maintenance

### Regular Tasks

1. Update dependencies monthly
2. Monitor error logs
3. Backup database weekly
4. Review analytics
5. Test all features
6. Update documentation

### Updates

```bash
npm update
cd backend && pip install --upgrade -r requirements.txt
```

## Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Render: https://render.com/docs
- Fly.io: https://fly.io/docs
- Neon: https://neon.tech/docs
