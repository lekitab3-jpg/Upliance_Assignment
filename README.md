# Data Analysis Assignment

A JavaScript data analysis tool that reads Excel files, performs data aggregation, creates visualizations, and generates reports.

## What This Does

This solution automates three main tasks:

1. Time-Based Data Arrangement - Groups data by entity and time period (daily, weekly, monthly)
2. Dynamic Chart Visualization - Creates line charts and saves as PNG images
3. Cross-Table Matching - Finds relationships between different datasets and calculates conversion rates

## Features

- 100% JavaScript implementation with no spreadsheet formulas
- Works with any Excel data structure
- Handles missing or incomplete data gracefully
- Calculates statistics: min, max, average, median, standard deviation
- Generates professional markdown reports with charts
- Reads data and writes 6 new analysis sheets to Excel
- Production-ready with error handling throughout  

## Quick Start

### Prerequisites
- Node.js version 14 or higher
- npm packages: xlsx, chartjs-node-canvas

### Installation

Install required packages:

```bash
npm install xlsx chartjs-node-canvas
```

### Run Analysis

```bash
node analyzer_v3.js
```

### Output Files

After running, you will get:
- ANALYSIS_REPORT.md - Report with questions and answers plus charts
- chart_Orders_Daily.png - Line chart visualization
- Data Analytics Intern Assignment - Data Set.xlsx - Updated with 6 new sheets

## Files Included

- analyzer_v3.js - Main program (587 lines)
- ANALYSIS_REPORT.md - Generated report
- chart_Orders_Daily.png - Generated chart
- DOCUMENTATION.md - Full technical documentation
- README.md - This file
- Data Analytics Intern...xlsx - Excel file

## How It Works

### Main Components

The program has one main class called DataAnalysisEngine with these methods:

initialize() - Loads the Excel file
task1_TimeBasedAggregation(dataView, granularity) - Groups data by time and entity
task2_DynamicChartData(aggregatedData, dataView, granularity) - Creates charts and PNG images
task3_CrossTableMatching(aggregatedData, dataView, matchView, granularity) - Matches data across tables

### Data Flow

Raw Excel File
    |
    v
Load all sheets into memory
    |
    v
Task 1: Aggregate data by date and entity
  - Orders Daily: 60 records become 53 aggregated
  - Orders Weekly: 60 records become 35 aggregated
  - Sessions Daily: 70 records become 38 aggregated
    |
    v
Task 2: Create chart data and generate PNG
  - Website vs Amazon comparison
  - 39 time points
  - Line chart visualization
    |
    v
Task 3: Match data between tables
  - Orders matched with Calls: 40% match
  - Sessions matched with Orders: 0% match
    |
    v
Generate 13 question-answer pairs
    |
    v
Write 6 new sheets to Excel
Write report to markdown
Save chart images

## What Gets Calculated

### Task 1: Time-Based Aggregation

Takes raw data and groups by date and entity. For example:

Input: 60 orders with dates and phone numbers
Output: Groups by date and customer phone, calculates:
  - Count of orders
  - Total amount
  - Average amount
  - Channel (Website or Amazon)

Statistics calculated:
  - Minimum amount
  - Maximum amount
  - Average amount
  - Median amount
  - Standard deviation

### Task 2: Chart Visualization

Creates a line chart showing:
  - X-axis: Dates
  - Y-axis: Number of orders
  - Lines: One for Website orders, one for Amazon orders
  - Image saved as PNG file (1200 x 600 pixels)
  - Embedded in the markdown report

### Task 3: Cross-Table Matching

Finds which orders have matching phone calls:
  - Looks up each order's phone number
  - Checks if there's a call with same number in same time period
  - Calculates conversion ratio (orders divided by calls)
  - Reports match rate (percentage of orders that have calls)

## Output Explanation

### Excel File Gets 6 New Sheets

1. Agg_Orders_Daily - Daily order aggregation (53 records)
2. Agg_Orders_Weekly - Weekly order aggregation (35 records)
3. Agg_Sessions_Daily - Daily session aggregation (38 records)
4. Chart_Orders_Daily - Data formatted for the chart
5. Match_Orders_vs_Calls - Matched orders with call data
6. Match_Sessions_vs_Orders - Matched sessions with order data

Each sheet contains all calculated metrics ready for further analysis.

### Markdown Report

The report file includes:
1. Overview of raw data counts
2. Three aggregation scenarios with statistics
3. Chart visualization with data table
4. Two matching scenarios with match rates
5. 13 question-and-answer pairs with insights

### Chart Image

A PNG file showing:
- Website orders as one line
- Amazon orders as another line
- Time on horizontal axis
- Order count on vertical axis  

## How to Customize

### Change Input File

Edit the last line of analyzer_v3.js:

```javascript
const excelPath = path.join(__dirname, 'Your_File.xlsx');
```

### Add New Analysis

Edit the run() method to change which data gets analyzed:

```javascript
async run() {
  this.initialize();
  
  const ordersDaily = this.task1_TimeBasedAggregation('Orders', 'Daily');
  const ordersWeekly = this.task1_TimeBasedAggregation('Orders', 'Weekly');
  
  await this.task2_DynamicChartData(ordersDaily, 'Orders', 'Daily');
  
  this.task3_CrossTableMatching(ordersWeekly, 'Orders', 'Calls', 'Weekly');
}
```

Supported data views: Orders, Sessions, Calls
Supported time granularity: Daily, Weekly, Monthly

## Data From Analysis

Results from the provided data:

Orders data:
  - Total: 60 records
  - Daily periods: 39 unique dates
  - Amount range: 12,999 to 50,997
  - Average order: 17,810
  - Total value: 943,940

Channel distribution:
  - Website: 48.33% of orders
  - Amazon: 51.67% of orders

Matching results:
  - Orders matched with Calls: 40% match rate
  - Sessions matched with Orders: 0% match rate

## Troubleshooting

Cannot find module 'xlsx':
```bash
npm install xlsx
```

Cannot find module 'chartjs-node-canvas':
```bash
npm install chartjs-node-canvas
```

Excel file not found:
- Check the file path in analyzer_v3.js
- Use the full absolute path if needed

Chart image is empty:
- Make sure the Excel data has values
- Check that aggregated data was created

## Standards Compliance

All code follows these rules:
- 100% JavaScript implementation
- No hardcoded dates or date ranges
- No spreadsheet formulas
- All logic is reusable and dynamic
- Missing data handled gracefully with fallback values

## Documentation

For more details see:
- DOCUMENTATION.md - Full technical documentation with code examples
- ANALYSIS_REPORT.md - Sample output report
- analyzer_v3.js - Source code (well commented)
