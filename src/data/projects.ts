export interface Project {
  id: string;
  slug: string;
  title: string;
  category: "Analytics" | "Engineering";
  badge: {
    text: string;
    variant: "cyan" | "blue" | "purple" | "emerald";
  };
  tools: string[];
  shortDescription: string;
  image: string;
  date: string;
  metrics: {
    label: string;
    value: string;
    trend?: string;
  }[];
  overview: string;
  problemStatement: string;
  methodology: string[];
  keyFindings: string[];
  businessImpact: string[];
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
  liveUrl?: string;
  githubUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "sales-performance-analysis",
    slug: "sales-performance-analysis",
    title: "Sales Performance Analysis",
    category: "Analytics",
    badge: {
      text: "Analytics",
      variant: "blue",
    },
    tools: ["Power BI", "SQL"],
    shortDescription:
      "Analyze sales data to find trends, top products, and performance metrics using Power BI.",
    image: "/images/project_sales.png",
    date: "2025",
    metrics: [
      { label: "Total Revenue", value: "$125,430", trend: "+12.5% MoM" },
      { label: "Orders Analyzed", value: "2,842", trend: "+8.3% MoM" },
      { label: "Profit Margin", value: "18.6%", trend: "+4.2% pts" },
      { label: "Top Segment", value: "Electronics (29%)" },
    ],
    overview:
      "An end-to-end commercial performance evaluation conducted on a multi-category retail dataset. The project integrates raw transaction databases with an intuitive executive Power BI dashboard, enabling stakeholders to rapidly diagnose revenue bottlenecks and identify margin growth drivers across regions.",
    problemStatement:
      "The business experienced monthly revenue fluctuations with limited visibility into product-level margins and regional delivery overheads. Decision-makers lacked real-time visibility into which product categories yielded net profit versus mere gross sales volume.",
    methodology: [
      "Extracted 50,000+ sales records from PostgreSQL using parameterized CTEs to consolidate orders, returns, and logistics fees.",
      "Engineered data modeling in Power BI using a Star Schema (fact_sales joined with dim_customers, dim_products, dim_dates).",
      "Created DAX measures for Year-over-Year (YoY) revenue growth, moving average sales velocity, and gross margin percentage.",
      "Designed an accessible visual layout prioritizing executive summary KPI cards, category breakdown donuts, and trendlines.",
    ],
    keyFindings: [
      "Electronics dominated top-line revenue (29%), but Home & Living delivered the highest net margin per order (24.1%).",
      "Q3 sales experienced a 14% drop attributable to stock-outs in regional fulfilment centers, not diminishing consumer demand.",
      "Discount rates exceeding 15% failed to drive incremental margin volume, resulting in margin erosion in two major categories.",
    ],
    businessImpact: [
      "Provided leadership with actionable visibility, recommending recalibration of promotional discounting thresholds.",
      "Reduced monthly reporting preparation from 12 hours of manual spreadsheets to automated daily dashboard refreshes.",
    ],
    codeSnippet: {
      language: "sql",
      title: "SQL Query: Monthly Margin & Category Velocity",
      code: `WITH monthly_sales AS (
    SELECT 
        DATE_TRUNC('month', o.order_date) AS sales_month,
        p.category_name,
        COUNT(DISTINCT o.order_id) AS total_orders,
        SUM(oi.quantity * oi.unit_price) AS gross_revenue,
        SUM(oi.quantity * (oi.unit_price - oi.unit_cost)) AS gross_profit
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN products p ON oi.product_id = p.product_id
    WHERE o.status = 'Completed'
    GROUP BY 1, 2
)
SELECT 
    sales_month,
    category_name,
    gross_revenue,
    gross_profit,
    ROUND((gross_profit / NULLIF(gross_revenue, 0) * 100)::numeric, 2) AS profit_margin_pct,
    RANK() OVER (PARTITION BY sales_month ORDER BY gross_revenue DESC) AS revenue_rank
FROM monthly_sales
ORDER BY sales_month DESC, revenue_rank ASC;`,
    },
    liveUrl: "https://app.powerbi.com/view?r=eyJrIjoiZGVtby1zYWxlcy1hbmFseXRpY3MtcG9ydGZvbGlvIn0%3D",
    githubUrl: "https://github.com/bonssss/sales-performance-analysis",
  },
  {
    id: "exploratory-data-analysis",
    slug: "exploratory-data-analysis",
    title: "Exploratory Data Analysis",
    category: "Analytics",
    badge: {
      text: "Analytics",
      variant: "blue",
    },
    tools: ["Python", "Pandas", "Matplotlib"],
    shortDescription:
      "Clean and explore a real-world dataset, handle missing values, and uncover patterns with visualizations.",
    image: "/images/project_eda.png",
    date: "2025",
    metrics: [
      { label: "Data Records Cleaned", value: "120,000+" },
      { label: "Missing Values Treated", value: "8.4% of rows" },
      { label: "Key Features Correlated", value: "24 Attributes" },
      { label: "Anomalies Detected", value: "340 Outliers" },
    ],
    overview:
      "A systematic exploratory investigation into demographic, behavioral, and transactional data patterns. Employs robust data wrangling techniques in Python, hypothesis validation, and rich visual distributions to uncover non-obvious correlations before downstream modeling.",
    problemStatement:
      "A raw customer transaction dataset exhibited substantial noise, including inconsistent datetime stamps, skewed distributions, and undetected multivariate outliers that distorted previous linear regression assumptions.",
    methodology: [
      "Assessed data quality using custom automated auditing functions (missingness heatmaps, cardinality checks, skewness scores).",
      "Applied iterative imputation and median imputation strategies based on feature distribution and missing mechanism (MAR).",
      "Conducted univariate and bivariate visual exploration with Seaborn and Matplotlib (KDE plots, boxplots, pair grids).",
      "Applied Interquartile Range (IQR) filtering and log-transformations to normalize right-skewed revenue variables.",
    ],
    keyFindings: [
      "Customer lifetime spend exhibited a severe Pareto distribution, with top 18% of accounts generating 72% of cumulative value.",
      "Correlation matrix revealed a strong negative correlation (-0.68) between service response latency and 90-day retention.",
      "Weekend transactions exhibited 2.4x higher basket size compared to weekday purchasing patterns.",
    ],
    businessImpact: [
      "Built a reproducible Jupyter analysis pipeline that cut exploratory data prep time for future analysis sprints by 60%.",
      "Documented clean feature transformation recipes adopted by subsequent analytical workflows.",
    ],
    codeSnippet: {
      language: "python",
      title: "Python Pipeline: Outlier Handling & Distribution Cleaning",
      code: `import pandas as pd
import numpy as np

def clean_and_transform_features(df: pd.DataFrame) -> pd.DataFrame:
    df_clean = df.copy()
    
    # Clean timestamp and derive temporal dimensions
    df_clean['order_date'] = pd.to_datetime(df_clean['order_date'], errors='coerce')
    df_clean['is_weekend'] = df_clean['order_date'].dt.dayofweek.isin([5, 6]).astype(int)
    
    # Impute missing values with group medians
    df_clean['tenure_months'] = df_clean.groupby('customer_tier')['tenure_months'].transform(
        lambda grp: grp.fillna(grp.median())
    )
    
    # Detect outliers using Interquartile Range (IQR)
    q25 = df_clean['transaction_amount'].quantile(0.25)
    q75 = df_clean['transaction_amount'].quantile(0.75)
    iqr = q75 - q25
    upper_bound = q75 + (1.5 * iqr)
    
    # Flag extreme outliers and apply log-transformation
    df_clean['is_outlier'] = (df_clean['transaction_amount'] > upper_bound).astype(int)
    df_clean['log_transaction_amount'] = np.log1p(df_clean['transaction_amount'])
    
    return df_clean`,
    },
    liveUrl: "https://nbviewer.org/github/bonssss/eda-data-pipeline/blob/main/notebooks/exploratory_analysis.ipynb",
    githubUrl: "https://github.com/bonssss/exploratory-data-analysis",
  },
  {
    id: "hr-analytics-dashboard",
    slug: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    category: "Analytics",
    badge: {
      text: "Analytics",
      variant: "blue",
    },
    tools: ["Power BI", "Excel"],
    shortDescription:
      "Designed a dashboard to analyze employee attrition, demographics, and workforce trends with actionable insights.",
    image: "/images/project_hr.png",
    date: "2024",
    metrics: [
      { label: "Workforce Sample", value: "1,470 Employees" },
      { label: "Overall Attrition Rate", value: "16.1%", trend: "-2.3% YoY" },
      { label: "Avg Employee Tenure", value: "7.0 Years" },
      { label: "High Risk Dept", value: "Sales & R&D" },
    ],
    overview:
      "An interactive human resources intelligence system designed to help leadership understand employee turnover drivers, demographic diversity, and compensation parity across organizational tiers.",
    problemStatement:
      "HR executives struggled to identify why early-career team members were departing within the first 18 months, leading to high recruiting costs and depleted project continuity.",
    methodology: [
      "Consolidated raw demographic, performance review, and exit survey files from Excel into a standardized data model.",
      "Built dynamic cohort retention metrics tracking attrition rates across salary bands, overtime frequency, and distance from home.",
      "Constructed custom visual cards with conditional formatting to spotlight departments exceeding the 15% attrition threshold.",
      "Implemented role-based slicers enabling HR managers to drill down by department, job role, and education field.",
    ],
    keyFindings: [
      "Employees working mandatory overtime exhibited a 30.5% attrition rate compared to only 10.0% for non-overtime staff.",
      "Single employees with 1 to 3 years of experience had the highest flight risk, primarily driven by below-benchmark salary bands.",
      "Departments with structured mentorship programs retained 88% of new hires through their second anniversary.",
    ],
    businessImpact: [
      "Empowered HR leadership with proactive risk indicators to intervene before high-performing specialists resign.",
      "Informed a revised compensation review cycle for junior technical and analytical positions.",
    ],
    codeSnippet: {
      language: "dax",
      title: "DAX Measures: Attrition Rate & Overtime Impact",
      code: `// DAX Measure: Attrition Rate
Attrition Rate % = 
VAR TotalExits = CALCULATE(COUNTROWS('Employees'), 'Employees'[Attrition] = "Yes")
VAR TotalHeadcount = COUNTROWS('Employees')
RETURN
    DIVIDE(TotalExits, TotalHeadcount, 0)

// DAX Measure: Overtime Attrition Impact Ratio
OT_Attrition_Differential = 
VAR Attrition_With_OT = 
    CALCULATE([Attrition Rate %], 'Employees'[OverTime] = "Yes")
VAR Attrition_Without_OT = 
    CALCULATE([Attrition Rate %], 'Employees'[OverTime] = "No")
RETURN
    DIVIDE(Attrition_With_OT - Attrition_Without_OT, Attrition_Without_OT, 0)`,
    },
    liveUrl: "https://app.powerbi.com/view?r=eyJrIjoiZGVtby1oci1hbmFseXRpY3MtcG9ydGZvbGlvIn0%3D",
    githubUrl: "https://github.com/bonssss/hr-analytics-dashboard",
  },
  {
    id: "shopcart-data-engineering-pipeline",
    slug: "shopcart-data-engineering-pipeline",
    title: "ShopCart: Medallion Data Pipeline",
    category: "Engineering",
    badge: {
      text: "Engineering",
      variant: "emerald",
    },
    tools: ["Python", "SQL", "DuckDB", "Parquet", "PostgreSQL", "Docker"],
    shortDescription:
      "A production-style Bronze-to-Gold pipeline for 3.47M NYC taxi records with incremental loads, quality gates and analytics-ready models.",
    image: "/images/project_shopcart.svg",
    date: "2025",
    metrics: [
      { label: "Source Records", value: "3.47M" },
      { label: "Gold Models", value: "3" },
      { label: "Quality Gates", value: "4" },
      { label: "Lookback Window", value: "7 days" },
    ],
    overview:
      "ShopCart is a hands-on data engineering project that implements a medallion architecture over NYC Yellow Taxi Trip Records. Raw monthly Parquet files land in Bronze, DuckDB SQL enriches them into a quality-flagged Silver layer, and three validated Gold models power reporting. The pipeline is incremental, schema-checked, cataloged, queryable, dockerized and loadable into PostgreSQL.",
    problemStatement:
      "Monthly taxi extracts contain millions of rows with inconsistent surcharge treatment, sign anomalies and duplicate deliveries. Ad-hoc batch SQL made reruns error-prone and prone to double-counting, while no automated quality gate, watermark or catalog existed to explain when and why a run failed.",
    methodology: [
      "Ingested raw monthly Parquet with ETag, size and SHA-256 change detection, exponential-backoff retries and a --dry-run preflight check.",
      "Validated the source schema with a contract that allows safe numeric widening and records new columns as schema evolution before any output is written.",
      "Transformed Bronze to Silver with DuckDB SQL, adding quality flags and isolating suspect rows in a quarantine layer instead of filtering them in place.",
      "Implemented incremental ingestion with a JSON watermark ledger, a configurable 7-day late-arrival lookback and a duplicate-safe merge that preserves genuine duplicate multiplicity.",
      "Enforced four critical defect-rate gates and advanced the watermark only after Gold models, row counts and quality checks all passed.",
      "Added a metadata catalog, run history, alerts, a read-only SQL query layer, partitioned Parquet export, a self-contained HTML dashboard, a Postgres warehouse loader and Docker Compose deployment.",
    ],
    keyFindings: [
      "Negative totals are reversals and adjustments — several components are negated together, concentrated in Dispute, Cash and No-charge payment types.",
      "Negative fares with nonnegative totals are sign anomalies concentrated in payment type 0; the underlying business cause is documented but still unresolved.",
      "Reconciliation mismatches track inconsistent surcharge treatment in the source, so the flag remains diagnostic and source total_amount is never overwritten.",
      "NULL congestion and Airport fees for payment type 0 are structural to the source, not per-row data loss.",
    ],
    businessImpact: [
      "Made reruns safe: watermark-backed incremental loads and duplicate-safe merges let monthly backfills replay without double-counting rows.",
      "Turned silent data problems into explicit failures with quarantine artifacts and defect-rate gates that stop the run on regressions.",
      "Gave analysts self-service access through named SQL views, a zero-dependency HTML dashboard and an idempotent PostgreSQL warehouse load.",
    ],
    codeSnippet: {
      language: "python",
      title: "Python: Watermark Filtering & Duplicate-Safe Silver Merge",
      code: `from datetime import datetime, timedelta
import duckdb

def watermark_for_run(watermark, lookback_days=7, full_refresh=False):
    """Replay a lookback window so late-arriving records are not lost."""
    if full_refresh or not watermark:
        return "2025-01-01 00:00:00", False
    last = datetime.fromisoformat(watermark)
    effective = last - timedelta(days=lookback_days)
    return effective.strftime("%Y-%m-%d %H:%M:%S"), True

def merge_silver(con: duckdb.DuckDBPyConnection, existing, slice_path, destination):
    """Insert only occurrences missing from Silver; keep real duplicates."""
    if not existing.exists():
        slice_path.replace(destination)
        return con.execute("SELECT COUNT(*) FROM read_parquet(?)",
                           [str(destination)]).fetchone()[0]

    before = con.execute("SELECT COUNT(*) FROM read_parquet(?)",
                         [str(existing)]).fetchone()[0]
    statement = f"""
        COPY (
            WITH old_counts AS (
                SELECT hash(*) AS row_hash, COUNT(*) AS occurrences
                FROM read_parquet(?) GROUP BY row_hash
            ),
            new_keyed AS (
                SELECT s.*, hash(s.*) AS row_hash,
                       ROW_NUMBER() OVER (PARTITION BY hash(s.*)) AS occurrence
                FROM read_parquet(?) s
            ),
            to_add AS (
                SELECT n.* EXCLUDE (row_hash, occurrence)
                FROM new_keyed n LEFT JOIN old_counts o USING (row_hash)
                WHERE n.occurrence > COALESCE(o.occurrences, 0)
            )
            SELECT * FROM read_parquet(?) UNION ALL BY NAME SELECT * FROM to_add
        ) TO '{destination.as_posix()}' (FORMAT PARQUET)
    """
    con.execute(statement, [str(existing), str(slice_path), str(existing)])
    after = con.execute("SELECT COUNT(*) FROM read_parquet(?)",
                        [str(destination)]).fetchone()[0]
    return after - before`,
    },
    githubUrl: "https://github.com/bonssss/data-engineering-journey/tree/master/shopcart",
  },

];
