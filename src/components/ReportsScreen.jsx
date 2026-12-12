import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';
import { getReports, generateLedgerCsv } from '../lib/ledger.js';

export function ReportsScreen({ currentLang }) {
  const t = getTranslation(currentLang);
  const [timeframe, setTimeframe] = useState('today');

  const report = getReports(timeframe);

  const handleExportCsv = () => {
    const csv = generateLedgerCsv();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `lanai-ledger-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="main-view">
      <div className="screen-header">
        <div>
          <h1 className="screen-title">{t.reportsTitle}</h1>
        </div>
        <button className="btn-small-outline" onClick={handleExportCsv}>
          📥 {t.exportCsvBtn}
        </button>
      </div>

      <div className="reports-timeframe-selector">
        <button
          className={`timeframe-btn ${timeframe === 'today' ? 'active' : ''}`}
          onClick={() => setTimeframe('today')}
        >
          {t.tabToday}
        </button>
        <button
          className={`timeframe-btn ${timeframe === 'week' ? 'active' : ''}`}
          onClick={() => setTimeframe('week')}
        >
          {t.tabWeek}
        </button>
        <button
          className={`timeframe-btn ${timeframe === 'month' ? 'active' : ''}`}
          onClick={() => setTimeframe('month')}
        >
          {t.tabMonth}
        </button>
      </div>

      <div className="report-summary-grid">
        <div className="report-stat-card">
          <div className="report-stat-title">{t.repTotalSales}</div>
          <div className="report-stat-val">₹{report.totalSales.toLocaleString('en-IN')}</div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-title">{t.repCollected}</div>
          <div className="report-stat-val" style={{ color: 'var(--mint)' }}>
            ₹{report.totalCollected.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-title">{t.repCreditGiven}</div>
          <div className="report-stat-val" style={{ color: 'var(--accent)' }}>
            ₹{report.creditGiven.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-title">{t.repExpenses}</div>
          <div className="report-stat-val" style={{ color: 'var(--danger)' }}>
            ₹{report.totalExpenses.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="report-stat-card profit">
          <div className="report-stat-title">{t.repEstimatedProfit}</div>
          <div className="report-stat-val">₹{report.estimatedProfit.toLocaleString('en-IN')}</div>
          <span style={{ fontSize: '13px', color: 'var(--mint)', fontWeight: '600' }}>
            Calculated: Total Sales - Wholesale Cost - Daily Expenses
          </span>
        </div>
      </div>

      <section className="chart-section">
        <div className="chart-title">
          <span>🔥 {t.topSellingTitle}</span>
          <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 'normal' }}>
            Volume sold
          </span>
        </div>

        {report.topSelling && report.topSelling.length > 0 ? (
          report.topSelling.slice(0, 5).map((item, idx) => (
            <div key={idx} className="css-bar-row">
              <div className="css-bar-labels">
                <span>{item.name}</span>
                <span>
                  <strong>{item.qty} {item.unit}</strong> (₹{item.revenue})
                </span>
              </div>
              <div className="css-bar-track">
                <div className="css-bar-fill" style={{ width: `${item.percent}%` }} />
              </div>
            </div>
          ))
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            No sales recorded in this timeframe yet.
          </div>
        )}
      </section>

      <section className="chart-section">
        <div className="chart-title">
          <span>📦 {t.reorderTitle}</span>
          <span className="badge badge-warning">{t.reorderEstimateBadge}</span>
        </div>

        {report.reorderSuggestions && report.reorderSuggestions.length > 0 ? (
          report.reorderSuggestions.map((item, idx) => (
            <div key={idx} className="ledger-item-card" style={{ marginBottom: '10px' }}>
              <div>
                <div className="customer-name">{item.name}</div>
                <div className="customer-meta">
                  Current Stock: <span style={{ color: 'var(--danger)', fontWeight: '700' }}>{item.stock} {item.unit}</span> (Min: {item.minStock} {item.unit})
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-warning" style={{ marginBottom: '4px' }}>{t.reorderEstimateBadge}</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--mint)' }}>
                  Order ~{item.suggestedQty} {item.unit}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ color: 'var(--success)', fontWeight: '600', fontSize: '15px' }}>
            ✅ All essential staples are currently above minimum inventory levels.
          </div>
        )}
      </section>
    </div>
  );
}
