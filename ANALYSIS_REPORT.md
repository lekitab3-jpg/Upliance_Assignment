# Data Analysis Report - Complete Solution
Generated: 2026-01-09T05:05:25.317Z
Source File: Data Analytics Intern Assignment - Data Set.xlsx

## Data Overview

- Orders_Raw: 60 records
- Sessions_Raw: 70 records
- Calls_Raw: 55 records


---

## TASK 1: Time-Based Data Arrangement

Parameters: Data View: Orders | Granularity: Daily

### Results Summary

Total Aggregated Records: 53
Time Periods: 39
Amount Statistics: Min=12999, Max=50997, Avg=17810.19
New Sheet Created: Agg_Orders_Daily

### Sample Records (First 10)

| TimeKey | Entity | Count | Channel | Total | Average |
|---------|--------|-------|---------|-------|----------|
| 2025-12-16 | 9650000000 | 2 | Website | 37998 | 18999 |
| 2025-12-14 | 9830044556 | 1 | Amazon | 18999 | 18999 |
| 2026-01-03 | 9830044556 | 2 | Website | 31998 | 15999 |
| 2025-12-18 | 9720011223 | 1 | Website | 18999 | 18999 |
| 2026-01-15 | 9650000000 | 2 | Amazon | 27998 | 13999 |
| 2025-12-07 | 9830000000 | 1 | Amazon | 16999 | 16999 |
| 2026-01-28 | 9830011223 | 1 | Amazon | 12999 | 12999 |
| 2025-12-02 | 9650000000 | 1 | Amazon | 16999 | 16999 |
| 2025-12-02 | 9830011223 | 1 | Website | 16999 | 16999 |
| 2025-12-02 | 9830044556 | 1 | Amazon | 14999 | 14999 |

---

## TASK 1: Time-Based Data Arrangement

Parameters: Data View: Orders | Granularity: Weekly

### Results Summary

Total Aggregated Records: 35
Time Periods: 11
Amount Statistics: Min=12999, Max=76995, Avg=26969.71
New Sheet Created: Agg_Orders_Weekly

### Sample Records (First 10)

| TimeKey | Entity | Count | Channel | Total | Average |
|---------|--------|-------|---------|-------|----------|
| 2025-W51 | 9650000000 | 2 | Website | 37998 | 18999 |
| 2025-W51 | 9830044556 | 2 | Website | 31998 | 15999 |
| 2025-W51 | 9720011223 | 3 | Amazon | 46997 | 15665.67 |
| 2025-W51 | 9830011223 | 1 | Amazon | 12999 | 12999 |
| 2026-W02 | 9830044556 | 3 | Website | 44997 | 14999 |
| 2026-W02 | 9720011223 | 1 | Website | 12999 | 12999 |
| 2026-W02 | 9830000000 | 2 | Website | 29998 | 14999 |
| 2026-W03 | 9650000000 | 2 | Amazon | 27998 | 13999 |
| 2026-W03 | 9720011223 | 4 | Website | 69996 | 17499 |
| 2026-W03 | 9830044556 | 2 | Amazon | 37998 | 18999 |

---

## TASK 1: Time-Based Data Arrangement

Parameters: Data View: Sessions | Granularity: Daily

### Results Summary

Total Aggregated Records: 38
Time Periods: 38
Amount Statistics: Min=0, Max=0, Avg=0.00
New Sheet Created: Agg_Sessions_Daily

### Sample Records (First 10)

| TimeKey | Entity | Count | Channel | Total | Average |
|---------|--------|-------|---------|-------|----------|
| 2026-01-12 |  | 3 | Unknown | 0 | 0 |
| 2025-12-08 |  | 3 | Unknown | 0 | 0 |
| 2025-12-12 |  | 2 | Unknown | 0 | 0 |
| 2026-01-10 |  | 3 | Unknown | 0 | 0 |
| 2026-01-23 |  | 3 | Unknown | 0 | 0 |
| 2026-01-20 |  | 1 | Unknown | 0 | 0 |
| 2025-12-17 |  | 2 | Unknown | 0 | 0 |
| 2026-01-02 |  | 2 | Unknown | 0 | 0 |
| 2026-01-03 |  | 1 | Unknown | 0 | 0 |
| 2025-12-10 |  | 4 | Unknown | 0 | 0 |

---

## TASK 2: Dynamic Chart Data & Visualization

Parameters: Data View: Orders | Granularity: Daily

### Results Summary

Chart Type: Multi-Channel Line Chart
Time Points: 39
Channels: Website, Amazon
Total Records: 60
Total Amount: 943940.00
New Sheet Created: Chart_Orders_Daily

### Chart Visualization

![Orders Daily Analysis](./chart_Orders_Daily.png)

### Chart Data (First 10 Rows)

| TimeKey | Website_Count | Amazon_Count |
|---------|---|---|
| 2025-12-01 | 1 | 0 |
| 2025-12-02 | 1 | 1 |
| 2025-12-03 | 1 | 2 |
| 2025-12-05 | 1 | 1 |
| 2025-12-06 | 1 | 0 |
| 2025-12-07 | 0 | 1 |
| 2025-12-09 | 0 | 1 |
| 2025-12-14 | 0 | 1 |
| 2025-12-15 | 1 | 1 |
| 2025-12-16 | 2 | 0 |

---

## TASK 3: Cross-Table Matching & Derived Metrics

Parameters: Primary: Orders | Secondary: Calls | Granularity: Weekly

### Matching Statistics

| Metric | Value |
|--------|-------|
| Total Records | 35 |
| Matched | 14 |
| Unmatched | 21 |
| Match Rate | 40.00% |

### Conversion Ratio Statistics

| Metric | Value |
|--------|-------|
| Min | 0.25 |
| Max | 3 |
| Average | 1.39 |
| Median | 1.00 |
| StdDev | 0.99 |

### Sample Matched Records (First 10)

| TimeKey | Entity | Primary | Secondary | Ratio | Amount |
|---------|--------|---------|-----------|-------|--------|
| 2025-W51 | 9720011223 | 3 | 1 | 3 | 46997.00 |
| 2025-W51 | 9830011223 | 1 | 2 | 0.5 | 12999.00 |
| 2026-W02 | 9830044556 | 3 | 1 | 3 | 44997.00 |
| 2026-W03 | 9720011223 | 4 | 3 | 1.3333 | 69996.00 |
| 2026-W03 | 9830044556 | 2 | 1 | 2 | 37998.00 |
| 2026-W03 | 9830011223 | 2 | 1 | 2 | 35998.00 |
| 2025-W50 | 9830011223 | 1 | 1 | 1 | 14999.00 |
| 2026-W05 | 9830011223 | 1 | 2 | 0.5 | 12999.00 |
| 2026-W05 | 9720011223 | 1 | 1 | 1 | 12999.00 |
| 2026-W05 | 9830044556 | 1 | 4 | 0.25 | 12999.00 |

### Sample Unmatched Records (First 10)

| TimeKey | Entity | Primary Count |
|---------|--------|---------------|
| 2025-W51 | 9650000000 | 2 |
| 2025-W51 | 9830044556 | 2 |
| 2026-W02 | 9720011223 | 1 |
| 2026-W02 | 9830000000 | 2 |
| 2026-W03 | 9650000000 | 2 |
| 2026-W03 | 9830000000 | 1 |
| 2025-W50 | 9830000000 | 1 |
| 2025-W50 | 9650000000 | 1 |
| 2026-W05 | 9830000000 | 1 |
| 2025-W49 | 9650000000 | 3 |

New Sheet Created: Match_Orders_vs_Calls


---

## TASK 3: Cross-Table Matching & Derived Metrics

Parameters: Primary: Sessions | Secondary: Orders | Granularity: Daily

### Matching Statistics

| Metric | Value |
|--------|-------|
| Total Records | 38 |
| Matched | 0 |
| Unmatched | 38 |
| Match Rate | 0.00% |

### Sample Matched Records (First 10)

| TimeKey | Entity | Primary | Secondary | Ratio | Amount |
|---------|--------|---------|-----------|-------|--------|

### Sample Unmatched Records (First 10)

| TimeKey | Entity | Primary Count |
|---------|--------|---------------|
| 2026-01-12 |  | 3 |
| 2025-12-08 |  | 3 |
| 2025-12-12 |  | 2 |
| 2026-01-10 |  | 3 |
| 2026-01-23 |  | 3 |
| 2026-01-20 |  | 1 |
| 2025-12-17 |  | 2 |
| 2026-01-02 |  | 2 |
| 2026-01-03 |  | 1 |
| 2025-12-10 |  | 4 |

New Sheet Created: Match_Sessions_vs_Orders


---

## Questions & Answers

Q1: How many time periods are there in Orders data at Daily granularity?

Answer: 39 unique time periods (53 total aggregated records)

Q2: What are the statistics for total amounts in Orders?

Answer: Min: 12999, Max: 50997, Avg: 17810.19, Median: 16999.00, Count: 53, Sum: 943940.00, StdDev: 6876.05

Q3: How many time periods are there in Orders data at Weekly granularity?

Answer: 11 unique time periods (35 total aggregated records)

Q4: What are the statistics for total amounts in Orders?

Answer: Min: 12999, Max: 76995, Avg: 26969.71, Median: 16999.00, Count: 35, Sum: 943940.00, StdDev: 16806.33

Q5: How many time periods are there in Sessions data at Daily granularity?

Answer: 38 unique time periods (38 total aggregated records)

Q6: What are the statistics for total amounts in Sessions?

Answer: Min: 0, Max: 0, Avg: 0.00, Median: 0.00, Count: 38, Sum: 0.00, StdDev: 0.00

Q7: How many channels are represented in the chart data?

Answer: 2 channels: Website, Amazon

Q8: What is the distribution of records by channel?

Answer: Website: 29 (48.33%) | Amazon: 31 (51.67%)

Q9: What is the match rate between Orders and Calls?

Answer: 40.00% (14 matched out of 35 records)

Q10: What are the conversion ratio statistics?

Answer: Min: 0.25, Max: 3, Avg: 1.39, Median: 1.00, StdDev: 0.99, Count: 14

Q11: What is the total amount comparison between Orders and Calls?

Answer: Primary: 943940.00 | Secondary: 0.00 | Ratio: 943940.0000

Q12: What is the match rate between Sessions and Orders?

Answer: 0.00% (0 matched out of 38 records)

Q13: What is the total amount comparison between Sessions and Orders?

Answer: Primary: 0.00 | Secondary: 0.00 | Ratio: 0.0000


---

## Excel File Updated

File saved successfully!

New Sheets Added:

- Agg_Sessions_Daily
- Chart_Orders_Daily
- Match_Sessions_vs_Orders

