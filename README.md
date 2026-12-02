# HealthLens: India Health Financing Explorer

Integrated semester project (FSD I, DBMS, EDA and DV).

**Team:** Saniya Mehraj Jameel Sayyed ([Roll No.]) and Shrawasti Dhole ([Roll No.]) · [CSE / AI&ML] · [Batch]

**Live site:** [add GitHub Pages link]

## What this project does
Studies district-level NFHS-4 and NFHS-5 data on health insurance coverage and out-of-pocket delivery costs.

| Part | What is in it |
|---|---|
| `eda/` | Google Colab notebook with cleaning and charts |
| `dbms/` | `schema.sql`, `data.sql`, `queries.sql` (MySQL 8) |
| root | The website: Home, Database, Analysis, Team (self-contained HTML files) |

## How the parts connect
`nfhs_district_health_long.csv` -> cleaned and explored in Colab (EDA) -> loaded into 6 normalised MySQL tables (DBMS) -> query results and chart data shown on the website (FSD).

## Run the database
`mysql -u root -p < dbms/schema.sql` then `mysql -u root -p < dbms/data.sql`

## Screenshots
[add screenshots of Home, Database and Analysis pages]

## Data source
India District-Level Health & Nutrition Statistics (Kaggle), original source NFHS-4/5, IIPS and MoHFW.
