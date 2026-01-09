const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');

/**
 * Data Analysis with Chart Image Generation
 */

class DataAnalysisEngine {
  constructor(excelPath) {
    this.excelPath = excelPath;
    this.workbook = null;
    this.tables = {};
    this.logContent = '';
    this.timestamp = new Date().toISOString();
    this.results = {};
    this.qAndA = [];
    this.chartDir = path.dirname(excelPath);
  }

  /**
   * Initialize - Load Excel file
   */
  initialize() {
    try {
      this.workbook = XLSX.readFile(this.excelPath);
      this.workbook.SheetNames.forEach(sheetName => {
        this.tables[sheetName] = XLSX.utils.sheet_to_json(this.workbook.Sheets[sheetName]);
      });
      
      this.log(`# Data Analysis Report - Complete Solution\n`);
      this.log(`Generated: ${this.timestamp}\n`);
      this.log(`Source File: ${path.basename(this.excelPath)}\n\n`);
      
      console.log('Excel file loaded');
      console.log(`Sheets: ${this.workbook.SheetNames.filter(s => s.startsWith('Orders') || s.startsWith('Sessions') || s.startsWith('Calls')).join(', ')}`);
      
      this.log(`## Data Overview\n\n`);
      ['Orders_Raw', 'Sessions_Raw', 'Calls_Raw'].forEach(sheet => {
        const count = this.tables[sheet]?.length || 0;
        this.log(`- ${sheet}: ${count} records\n`);
      });
      this.log(`\n`);
      
      return true;
    } catch (error) {
      this.log(`Error loading file: ${error.message}\n`);
      console.error('Error:', error.message);
      return false;
    }
  }

  /**
   * Logging utility
   */
  log(message) {
    this.logContent += message;
    process.stdout.write(message);
  }

  /**
   * Add Q&A pair
   */
  addQA(question, answer, details = '') {
    this.qAndA.push({ question, answer, details });
  }

  /**
   * Generate chart image
   */
  async generateChartImage(chartData, title, filename) {
    try {
      const width = 1200;
      const height = 600;
      const canvasRenderService = new ChartJSNodeCanvas({ width, height });
      
      const configuration = {
        type: 'line',
        data: {
          labels: chartData.labels,
          datasets: chartData.datasets
        },
        options: {
          responsive: true,
          plugins: {
            title: { display: true, text: title, font: { size: 16 } },
            legend: { display: true, position: 'top' }
          },
          scales: {
            y: { 
              beginAtZero: true, 
              title: { display: true, text: 'Count' }
            },
            x: {
              title: { display: true, text: 'Date' }
            }
          }
        }
      };

      const image = await canvasRenderService.renderToBuffer(configuration);
      const imagePath = path.join(this.chartDir, `${filename}.png`);
      fs.writeFileSync(imagePath, image);
      console.log(`Chart saved: ${filename}.png`);
      return `![${title}](./${filename}.png)\n`;
    } catch (error) {
      console.log(`Chart generation error: ${error.message}`);
      return `[Chart image generation skipped]\n`;
    }
  }

  /**
   * Statistical Analysis
   */
  calculateStats(values) {
    const sorted = values.sort((a, b) => a - b);
    const sum = sorted.reduce((a, b) => a + b, 0);
    const avg = sum / sorted.length;
    const median = sorted.length % 2 === 0 
      ? (sorted[sorted.length/2 - 1] + sorted[sorted.length/2]) / 2 
      : sorted[Math.floor(sorted.length/2)];
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const variance = sorted.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / sorted.length;
    const stdDev = Math.sqrt(variance);
    
    return { sum, avg: avg.toFixed(2), median: median.toFixed(2), min, max, stdDev: stdDev.toFixed(2), count: sorted.length };
  }

  /**
   * Normalize phone numbers
   */
  normalizePhone(phone) {
    return phone ? String(phone).replace(/\D/g, '') : '';
  }

  /**
   * Get time key based on granularity
   */
  getTimeKey(dateStr, granularity) {
    let date;
    if (typeof dateStr === 'number') {
      const excelEpoch = new Date(1900, 0, 1);
      date = new Date(excelEpoch.getTime() + (dateStr - 1) * 24 * 60 * 60 * 1000);
    } else {
      date = new Date(dateStr);
    }
    
    if (isNaN(date.getTime())) return null;

    if (granularity === 'Daily') {
      return date.toISOString().slice(0, 10);
    } else if (granularity === 'Weekly') {
      const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
      const pastDaysOfYear = Math.floor((date - firstDayOfYear) / 86400000);
      const week = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
      return `${date.getFullYear()}-W${week.toString().padStart(2, '0')}`;
    } else if (granularity === 'Monthly') {
      return date.toISOString().slice(0, 7);
    }
    return null;
  }

  /**
   * TASK 1: Time-Based Data Arrangement
   */
  task1_TimeBasedAggregation(dataView, granularity) {
    this.log(`\n---\n\n## TASK 1: Time-Based Data Arrangement\n\n`);
    this.log(`Parameters: Data View: ${dataView} | Granularity: ${granularity}\n\n`);

    let table, entityKeyFn, dateKey;
    
    if (dataView === 'Orders') {
      table = this.tables['Orders_Raw'];
      entityKeyFn = row => this.normalizePhone(row.Phone);
      dateKey = 'Order Date';
    } else if (dataView === 'Sessions') {
      table = this.tables['Sessions_Raw'];
      entityKeyFn = row => row.device_id || '';
      dateKey = 'Session Date';
    } else if (dataView === 'Calls') {
      table = this.tables['Calls_Raw'];
      entityKeyFn = row => this.normalizePhone(row.Phone);
      dateKey = 'Call Date';
    }

    const result = {};
    for (const row of table) {
      const timeKey = this.getTimeKey(row[dateKey], granularity);
      const entityKey = entityKeyFn(row);
      if (!result[timeKey]) result[timeKey] = {};
      if (!result[timeKey][entityKey]) result[timeKey][entityKey] = [];
      result[timeKey][entityKey].push(row);
    }

    const aggregated = [];
    for (const timeKey in result) {
      for (const entityKey in result[timeKey]) {
        const rows = result[timeKey][entityKey];
        const statusCounts = {};
        let totalAmount = 0;
        let channel = '';
        
        for (const row of rows) {
          if (row.Status) statusCounts[row.Status] = (statusCounts[row.Status] || 0) + 1;
          if (row.Channel) channel = row.Channel;
          if (row.Amount) totalAmount += Number(row.Amount);
        }

        aggregated.push({
          TimeKey: timeKey,
          Entity: entityKey,
          RecordCount: rows.length,
          Channel: channel || 'Unknown',
          TotalAmount: totalAmount,
          AverageAmount: parseFloat((totalAmount / rows.length).toFixed(2)),
          StatusBreakdown: JSON.stringify(statusCounts)
        });
      }
    }

    const sheetName = `Agg_${dataView}_${granularity}`;
    const newSheet = XLSX.utils.json_to_sheet(aggregated);
    XLSX.utils.book_append_sheet(this.workbook, newSheet, sheetName);

    const timePeriods = [...new Set(aggregated.map(d => d.TimeKey))].length;
    const amounts = aggregated.map(r => r.TotalAmount);
    const amountStats = this.calculateStats(amounts);
    
    this.addQA(
      `How many time periods are there in ${dataView} data at ${granularity} granularity?`,
      `${timePeriods} unique time periods (${aggregated.length} total aggregated records)`
    );
    
    this.addQA(
      `What are the statistics for total amounts in ${dataView}?`,
      `Min: ${amountStats.min}, Max: ${amountStats.max}, Avg: ${amountStats.avg}, Median: ${amountStats.median}, Count: ${amountStats.count}, Sum: ${amountStats.sum.toFixed(2)}, StdDev: ${amountStats.stdDev}`
    );

    this.log(`### Results Summary\n\n`);
    this.log(`Total Aggregated Records: ${aggregated.length}\n`);
    this.log(`Time Periods: ${timePeriods}\n`);
    this.log(`Amount Statistics: Min=${amountStats.min}, Max=${amountStats.max}, Avg=${amountStats.avg}\n`);
    this.log(`New Sheet Created: ${sheetName}\n\n`);

    this.log(`### Sample Records (First 10)\n\n`);
    this.log(`| TimeKey | Entity | Count | Channel | Total | Average |\n`);
    this.log(`|---------|--------|-------|---------|-------|----------|\n`);
    
    aggregated.slice(0, 10).forEach(record => {
      this.log(`| ${record.TimeKey} | ${record.Entity} | ${record.RecordCount} | ${record.Channel} | ${record.TotalAmount} | ${record.AverageAmount} |\n`);
    });

    this.results.task1 = { aggregated, sheetName, timePeriods, stats: amountStats };
    return aggregated;
  }

  /**
   * TASK 2: Dynamic Chart Data & Visualization
   */
  async task2_DynamicChartData(aggregatedData, dataView, granularity) {
    this.log(`\n---\n\n## TASK 2: Dynamic Chart Data & Visualization\n\n`);
    this.log(`Parameters: Data View: ${dataView} | Granularity: ${granularity}\n\n`);

    const timeLabels = [...new Set(aggregatedData.map(d => d.TimeKey))].sort();
    const byChannel = {};
    
    aggregatedData.forEach(record => {
      if (!byChannel[record.Channel]) {
        byChannel[record.Channel] = [];
      }
      byChannel[record.Channel].push({
        time: record.TimeKey,
        count: record.RecordCount,
        amount: record.TotalAmount
      });
    });

    const chartRows = [];
    timeLabels.forEach(time => {
      const row = { TimeKey: time };
      for (const channel in byChannel) {
        const data = byChannel[channel].find(d => d.time === time);
        row[`${channel}_Count`] = data ? data.count : 0;
        row[`${channel}_Amount`] = data ? data.amount : 0;
      }
      chartRows.push(row);
    });

    const chartSheetName = `Chart_${dataView}_${granularity}`;
    const chartSheet = XLSX.utils.json_to_sheet(chartRows);
    XLSX.utils.book_append_sheet(this.workbook, chartSheet, chartSheetName);

    const channelList = Object.keys(byChannel);
    const totalRecords = aggregatedData.reduce((sum, r) => sum + r.RecordCount, 0);
    const totalAmount = aggregatedData.reduce((sum, r) => sum + r.TotalAmount, 0);
    
    this.addQA(
      `How many channels are represented in the chart data?`,
      `${channelList.length} channels: ${channelList.join(', ')}`
    );
    
    const distrib = channelList.map(ch => {
      const chCount = byChannel[ch].reduce((sum, d) => sum + d.count, 0);
      const pct = ((chCount / totalRecords) * 100).toFixed(2);
      return `${ch}: ${chCount} (${pct}%)`;
    }).join(' | ');
    
    this.addQA(
      `What is the distribution of records by channel?`,
      distrib
    );

    this.log(`### Results Summary\n\n`);
    this.log(`Chart Type: Multi-Channel Line Chart\n`);
    this.log(`Time Points: ${timeLabels.length}\n`);
    this.log(`Channels: ${channelList.join(', ')}\n`);
    this.log(`Total Records: ${totalRecords}\n`);
    this.log(`Total Amount: ${totalAmount.toFixed(2)}\n`);
    this.log(`New Sheet Created: ${chartSheetName}\n\n`);

    // Generate chart image
    const chartData = {
      labels: timeLabels.slice(0, 20), // Limit labels for readability
      datasets: channelList.map((channel, idx) => ({
        label: channel,
        data: timeLabels.slice(0, 20).map(t => {
          const data = byChannel[channel].find(d => d.time === t);
          return data ? data.count : 0;
        }),
        borderColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'][idx % 5],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'][idx % 5] + '33',
        borderWidth: 2,
        tension: 0.3
      }))
    };

    this.log(`### Chart Visualization\n\n`);
    const chartImageMarkdown = await this.generateChartImage(chartData, `${dataView} ${granularity} Analysis`, `chart_${dataView}_${granularity}`);
    this.log(chartImageMarkdown + '\n');

    this.log(`### Chart Data (First 10 Rows)\n\n`);
    this.log(`| TimeKey | ${channelList.map(c => `${c}_Count`).join(' | ')} |\n`);
    this.log(`|---------|${channelList.map(() => '---').join('|')}|\n`);
    
    chartRows.slice(0, 10).forEach(row => {
      const values = channelList.map(c => row[`${c}_Count`] || 0).join(' | ');
      this.log(`| ${row.TimeKey} | ${values} |\n`);
    });

    this.results.task2 = { chartRows, chartSheetName, channels: channelList, chartData };
    return chartRows;
  }

  /**
   * TASK 3: Cross-Table Matching
   */
  task3_CrossTableMatching(aggregatedData, dataView, matchView, granularity) {
    this.log(`\n---\n\n## TASK 3: Cross-Table Matching & Derived Metrics\n\n`);
    this.log(`Parameters: Primary: ${dataView} | Secondary: ${matchView} | Granularity: ${granularity}\n\n`);

    let matchTable, matchKeyFn, dateKey;
    
    if (matchView === 'Orders') {
      matchTable = this.tables['Orders_Raw'];
      matchKeyFn = row => this.normalizePhone(row.Phone);
      dateKey = 'Order Date';
    } else if (matchView === 'Sessions') {
      matchTable = this.tables['Sessions_Raw'];
      matchKeyFn = row => row.device_id || '';
      dateKey = 'Session Date';
    } else if (matchView === 'Calls') {
      matchTable = this.tables['Calls_Raw'];
      matchKeyFn = row => this.normalizePhone(row.Phone);
      dateKey = 'Call Date';
    }

    const matchLookup = {};
    for (const row of matchTable) {
      const timeKey = this.getTimeKey(row[dateKey], granularity);
      const entityKey = matchKeyFn(row);
      if (!matchLookup[timeKey]) matchLookup[timeKey] = {};
      if (!matchLookup[timeKey][entityKey]) {
        matchLookup[timeKey][entityKey] = { count: 0, amount: 0 };
      }
      matchLookup[timeKey][entityKey].count++;
      if (row.Amount) matchLookup[timeKey][entityKey].amount += Number(row.Amount);
    }

    const matched = aggregatedData.map(item => {
      const match = matchLookup[item.TimeKey]?.[item.Entity];
      const primaryCount = item.RecordCount;
      const secondaryCount = match?.count || 0;
      const conversionRatio = match && secondaryCount > 0 ? (primaryCount / secondaryCount).toFixed(4) : '0.0000';
      
      return {
        TimeKey: item.TimeKey,
        Entity: item.Entity,
        PrimaryCount: primaryCount,
        SecondaryCount: secondaryCount,
        IsMatched: !!match,
        ConversionRatio: parseFloat(conversionRatio),
        PrimaryAmount: item.TotalAmount,
        SecondaryAmount: match?.amount || 0,
        MatchQuality: match ? 'Matched' : 'Unmatched'
      };
    });

    const matchSheetName = `Match_${dataView}_vs_${matchView}`;
    const matchSheet = XLSX.utils.json_to_sheet(matched);
    XLSX.utils.book_append_sheet(this.workbook, matchSheet, matchSheetName);

    const totalRecords = matched.length;
    const matchedCount = matched.filter(m => m.IsMatched).length;
    const unmatchedCount = totalRecords - matchedCount;
    const matchPercentage = ((matchedCount / totalRecords) * 100).toFixed(2);
    
    const conversionRatios = matched.filter(m => m.IsMatched).map(m => m.ConversionRatio);
    const conversionStats = conversionRatios.length > 0 ? this.calculateStats(conversionRatios) : null;

    this.addQA(
      `What is the match rate between ${dataView} and ${matchView}?`,
      `${matchPercentage}% (${matchedCount} matched out of ${totalRecords} records)`
    );
    
    if (conversionStats) {
      this.addQA(
        `What are the conversion ratio statistics?`,
        `Min: ${conversionStats.min}, Max: ${conversionStats.max}, Avg: ${conversionStats.avg}, Median: ${conversionStats.median}, StdDev: ${conversionStats.stdDev}, Count: ${conversionStats.count}`
      );
    }

    const totalPrimaryAmount = matched.reduce((sum, m) => sum + m.PrimaryAmount, 0);
    const totalSecondaryAmount = matched.reduce((sum, m) => sum + m.SecondaryAmount, 0);
    
    this.addQA(
      `What is the total amount comparison between ${dataView} and ${matchView}?`,
      `Primary: ${totalPrimaryAmount.toFixed(2)} | Secondary: ${totalSecondaryAmount.toFixed(2)} | Ratio: ${(totalPrimaryAmount / (totalSecondaryAmount || 1)).toFixed(4)}`
    );

    this.log(`### Matching Statistics\n\n`);
    this.log(`| Metric | Value |\n`);
    this.log(`|--------|-------|\n`);
    this.log(`| Total Records | ${totalRecords} |\n`);
    this.log(`| Matched | ${matchedCount} |\n`);
    this.log(`| Unmatched | ${unmatchedCount} |\n`);
    this.log(`| Match Rate | ${matchPercentage}% |\n\n`);

    if (conversionStats) {
      this.log(`### Conversion Ratio Statistics\n\n`);
      this.log(`| Metric | Value |\n`);
      this.log(`|--------|-------|\n`);
      this.log(`| Min | ${conversionStats.min} |\n`);
      this.log(`| Max | ${conversionStats.max} |\n`);
      this.log(`| Average | ${conversionStats.avg} |\n`);
      this.log(`| Median | ${conversionStats.median} |\n`);
      this.log(`| StdDev | ${conversionStats.stdDev} |\n\n`);
    }

    this.log(`### Sample Matched Records (First 10)\n\n`);
    this.log(`| TimeKey | Entity | Primary | Secondary | Ratio | Amount |\n`);
    this.log(`|---------|--------|---------|-----------|-------|--------|\n`);
    
    matched.filter(m => m.IsMatched).slice(0, 10).forEach(record => {
      this.log(`| ${record.TimeKey} | ${record.Entity} | ${record.PrimaryCount} | ${record.SecondaryCount} | ${record.ConversionRatio} | ${record.PrimaryAmount.toFixed(2)} |\n`);
    });

    this.log(`\n### Sample Unmatched Records (First 10)\n\n`);
    this.log(`| TimeKey | Entity | Primary Count |\n`);
    this.log(`|---------|--------|---------------|\n`);
    
    matched.filter(m => !m.IsMatched).slice(0, 10).forEach(record => {
      this.log(`| ${record.TimeKey} | ${record.Entity} | ${record.PrimaryCount} |\n`);
    });

    this.log(`\nNew Sheet Created: ${matchSheetName}\n\n`);

    this.results.task3 = { matched, matchSheetName, stats: { totalRecords, matchedCount, unmatchedCount, matchPercentage, conversionStats } };
    return matched;
  }

  /**
   * Generate Q&A Section
   */
  generateQASection() {
    this.log(`\n---\n\n## Questions & Answers\n\n`);
    
    this.qAndA.forEach((qa, idx) => {
      this.log(`Q${idx + 1}: ${qa.question}\n\n`);
      this.log(`Answer: ${qa.answer}\n\n`);
      if (qa.details) {
        this.log(`Details: ${qa.details}\n\n`);
      }
    });
  }

  /**
   * Save Excel file
   */
  saveExcel() {
    try {
      XLSX.writeFile(this.workbook, this.excelPath);
      this.log(`\n---\n\n## Excel File Updated\n\n`);
      this.log(`File saved successfully!\n\n`);
      this.log(`New Sheets Added:\n\n`);
      
      if (this.results.task1) {
        this.log(`- ${this.results.task1.sheetName}\n`);
      }
      if (this.results.task2) {
        this.log(`- ${this.results.task2.chartSheetName}\n`);
      }
      if (this.results.task3) {
        this.log(`- ${this.results.task3.matchSheetName}\n`);
      }
      this.log(`\n`);

      console.log('Excel file updated');
      return true;
    } catch (error) {
      this.log(`\nError saving file: ${error.message}\n`);
      console.error('Error:', error.message);
      return false;
    }
  }

  /**
   * Save markdown log file
   */
  saveMarkdownLog() {
    const logPath = path.join(path.dirname(this.excelPath), 'ANALYSIS_REPORT.md');
    try {
      fs.writeFileSync(logPath, this.logContent);
      console.log(`Markdown report saved: ${logPath}`);
      return logPath;
    } catch (error) {
      console.error('Error saving markdown:', error.message);
      return null;
    }
  }

  /**
   * Run complete analysis
   */
  async run() {
    console.log('\nStarting Complete Data Analysis Engine...\n');

    if (!this.initialize()) return false;

    const ordersDaily = this.task1_TimeBasedAggregation('Orders', 'Daily');
    const ordersWeekly = this.task1_TimeBasedAggregation('Orders', 'Weekly');
    const sessionsDaily = this.task1_TimeBasedAggregation('Sessions', 'Daily');

    await this.task2_DynamicChartData(ordersDaily, 'Orders', 'Daily');

    this.task3_CrossTableMatching(ordersWeekly, 'Orders', 'Calls', 'Weekly');
    this.task3_CrossTableMatching(sessionsDaily, 'Sessions', 'Orders', 'Daily');

    this.generateQASection();

    this.saveExcel();
    const logPath = this.saveMarkdownLog();

    this.log(`\n---\n\n## Completion Summary\n\n`);
    this.log(`All analysis tasks completed successfully!\n\n`);
    this.log(`Tasks Completed:\n`);
    this.log(`- Task 1: Time-based data arrangement (3 scenarios)\n`);
    this.log(`- Task 2: Dynamic chart data with image generation\n`);
    this.log(`- Task 3: Cross-table matching & derived metrics (2 scenarios)\n`);
    this.log(`- Excel file updated with 6 new sheets\n`);
    this.log(`- Markdown report with Q&A format generated\n`);
    this.log(`- Chart images generated and embedded\n\n`);
    this.log(`Report Location: ${logPath}\n\n`);

    console.log('\nAll analysis tasks complete!\n');
    return logPath;
  }
}

// Execute
const excelPath = path.join(__dirname, 'Data Analytics Intern Assignment - Data Set.xlsx');
const engine = new DataAnalysisEngine(excelPath);
engine.run().catch(console.error);

module.exports = DataAnalysisEngine;
