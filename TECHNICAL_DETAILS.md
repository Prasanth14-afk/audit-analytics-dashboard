# Technical Implementation Details

## Frontend Architecture

### Component Structure

**Layout Components**
- `Sidebar.tsx`: Navigation with active state tracking
- `Header.tsx`: Global search and user profile

**UI Components**
- `Card.tsx`: Reusable card container with variants
- `KPICard.tsx`: Metric display with trend indicators
- `Badge.tsx`: Status indicators with color variants
- `Button.tsx`: Action buttons with multiple styles

**Dashboard Components**
Each dashboard is a client component with:
- State management using React hooks
- Data fetching simulation (replace with API calls)
- Responsive layouts
- Interactive charts using Recharts

### Styling Approach

**Tailwind CSS Configuration**
- Custom color palette for audit themes
- Utility classes for responsive design
- Gradient utilities for visual appeal
- Animation classes for interactions

**Color Scheme**
- Primary: Blue (trust, professionalism)
- Accent: Purple (innovation)
- Success: Green (positive indicators)
- Warning: Orange (attention needed)
- Danger: Red (critical issues)

### Data Visualization

**Recharts Components Used**
- LineChart: Trend analysis over time
- BarChart: Comparative metrics
- PieChart: Distribution analysis
- ScatterChart: Anomaly visualization with bubble sizing

**Chart Configuration**
- Responsive containers (100% width)
- Custom tooltips with formatted values
- Color-coded data series
- Interactive legends
- Grid lines for readability

## Backend Architecture

### FastAPI Structure

**Router Organization**
Each domain has its own router:
- `kpi.py`: Overview metrics
- `data_quality.py`: DQ checks and issues
- `controls.py`: Control test results
- `journal_entries.py`: JE filtering and analysis
- `anomalies.py`: ML detection endpoints
- `otc_ptp.py`: Cash flow analytics
- `admin.py`: Data management

**CORS Configuration**
Allows cross-origin requests from Next.js frontend during development.

### Data Models (Future Implementation)

Using SQLAlchemy ORM:

```python
class JournalEntry(Base):
    __tablename__ = "journal_entries"
    
    je_id = Column(String(50))
    je_line_id = Column(Integer)
    date = Column(Date)
    amount_dr = Column(Numeric(15, 2))
    amount_cr = Column(Numeric(15, 2))
    # ... other fields
```

### Anomaly Detection Implementation

**Isolation Forest**
```python
from sklearn.ensemble import IsolationForest

def detect_anomalies_isoforest(data):
    features = data[['amount', 'hour', 'account_freq', 'user_freq']]
    model = IsolationForest(contamination=0.1, random_state=42)
    predictions = model.fit_predict(features)
    scores = model.score_samples(features)
    return predictions, scores
```

**Z-Score Analysis**
```python
from scipy import stats

def detect_anomalies_zscore(data, threshold=3):
    z_scores = np.abs(stats.zscore(data['amount']))
    return z_scores > threshold
```

**Benford's Law**
```python
def check_benfords_law(amounts):
    first_digits = [int(str(abs(x))[0]) for x in amounts if x != 0]
    observed = np.bincount(first_digits)[1:] / len(first_digits)
    expected = np.log10(1 + 1/np.arange(1, 10))
    chi_square = np.sum((observed - expected)**2 / expected)
    return chi_square > threshold
```

## Data Quality Checks Implementation

### Null Value Check
```python
def check_null_values(df, required_fields):
    null_counts = df[required_fields].isnull().sum()
    return null_counts[null_counts > 0]
```

### Balance Check
```python
def check_je_balance(df):
    balance = df.groupby('je_id').apply(
        lambda x: x['amount_dr'].sum() - x['amount_cr'].sum()
    )
    return balance[balance != 0]
```

### Duplicate Detection
```python
def detect_duplicates(df, keys=['vendor_id', 'amount', 'date']):
    duplicates = df[df.duplicated(subset=keys, keep=False)]
    return duplicates
```

## Controls Testing Implementation

### Segregation of Duties
```python
def check_sod(df):
    violations = df[df['user_id'] == df['approved_by']]
    return violations
```

### Business Hours Check
```python
def check_business_hours(df):
    df['hour'] = pd.to_datetime(df['posting_time']).dt.hour
    outside_hours = df[(df['hour'] < 8) | (df['hour'] > 18)]
    return outside_hours
```

### Round Number Detection
```python
def detect_round_numbers(df):
    round_amounts = df[df['amount_dr'] % 1000 == 0]
    return round_amounts
```

## Performance Optimizations

### Frontend
- Server-side rendering for initial load
- Code splitting by route
- Image optimization with Next.js Image
- Lazy loading for charts
- Memoization of expensive calculations

### Backend
- Database connection pooling
- Query optimization with indexes
- Response caching with Redis (future)
- Pagination for large datasets
- Async/await for concurrent operations

### Database
- Indexes on frequently queried columns
- Partitioning by date for large tables
- Materialized views for complex aggregations
- Regular VACUUM and ANALYZE

## Security Considerations

### Input Validation
```python
from pydantic import BaseModel, validator

class JournalEntryCreate(BaseModel):
    je_id: str
    amount_dr: float
    amount_cr: float
    
    @validator('amount_dr', 'amount_cr')
    def validate_amount(cls, v):
        if v < 0:
            raise ValueError('Amount must be non-negative')
        return v
```

### SQL Injection Prevention
Using parameterized queries with SQLAlchemy:
```python
stmt = select(JournalEntry).where(JournalEntry.je_id == je_id)
result = session.execute(stmt)
```

### Environment Variables
Never commit secrets:
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    secret_key: str
    
    class Config:
        env_file = ".env"
```

## Testing Strategy

### Unit Tests
```python
def test_check_sod():
    df = pd.DataFrame({
        'user_id': ['user1', 'user2'],
        'approved_by': ['user1', 'user3']
    })
    violations = check_sod(df)
    assert len(violations) == 1
```

### Integration Tests
```python
def test_api_kpi_overview(client):
    response = client.get("/kpi/overview")
    assert response.status_code == 200
    assert "totalJEs" in response.json()
```

### E2E Tests (Future)
Using Playwright or Cypress for frontend testing.

## Monitoring and Logging

### Backend Logging
```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@router.get("/je")
async def get_journal_entries():
    logger.info("Fetching journal entries")
    # ... logic
    logger.info(f"Returned {len(entries)} entries")
```

### Error Tracking
Integration with Sentry:
```python
import sentry_sdk

sentry_sdk.init(dsn="your-dsn")
```

## Scalability Considerations

### Horizontal Scaling
- Stateless backend services
- Load balancer distribution
- Database read replicas
- Caching layer (Redis)

### Vertical Scaling
- Database optimization
- Query tuning
- Index optimization
- Connection pooling

### Data Volume
- Partitioning large tables
- Archiving old data
- Incremental processing
- Batch operations

## Future Enhancements

### Technical Improvements
- WebSocket for real-time updates
- GraphQL for flexible queries
- Server-sent events for notifications
- Worker queues for long-running tasks

### ML Enhancements
- Time series forecasting
- Clustering for pattern detection
- Neural networks for complex patterns
- Ensemble methods for better accuracy

### Integration
- ERP connectors (SAP, Oracle)
- Data warehouse integration
- BI tool integration (Tableau, Power BI)
- Email/Slack notifications

## Code Quality

### Linting
```bash
eslint . --ext .ts,.tsx
black backend/
pylint backend/
```

### Type Checking
```bash
tsc --noEmit
mypy backend/
```

### Code Formatting
```bash
prettier --write "**/*.{ts,tsx,js,jsx,json}"
black backend/
```

## Documentation

All functions include docstrings:
```python
def detect_anomalies(data: pd.DataFrame, method: str) -> pd.DataFrame:
    """
    Detect anomalies in journal entries.
    
    Args:
        data: DataFrame with journal entry data
        method: Detection method (isoforest, zscore, benford)
    
    Returns:
        DataFrame with anomaly scores and flags
    
    Raises:
        ValueError: If method is not supported
    """
```

## Contribution Guidelines

- Follow TypeScript/Python style guides
- Write tests for new features
- Update documentation
- Use meaningful commit messages
- Create pull requests for review
