import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';

export function HistoryScreen({
  sales,
  payments,
  expenses,
  currentLang,
  onUndo
}) {
  const t = getTranslation(currentLang);
  const [selectedTx, setSelectedTx] = useState(null);

  // Combine and sort chronologically (newest first)
  const combinedHistory = [
    ...sales.map(s => ({ ...s, txType: 'sale' })),
    ...payments.map(p => ({ ...p, txType: 'payment' })),
    ...expenses.map(e => ({ ...e, txType: 'expense' }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const handleConfirmUndo = () => {
    if (selectedTx) {
      onUndo(selectedTx.id);
      setSelectedTx(null);
    }
  };

  const formatTime = (iso) => {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return iso;
    }
  };

  return (
    <div className="main-view">
      <div className="screen-header">
        <div>
          <h1 className="screen-title">{t.historyTitle}</h1>
          <p className="screen-subtitle">{t.historySubtitle}</p>
        </div>
      </div>

      <div className="ledger-list">
        {combinedHistory.map((tx) => {
          const isReversed = tx.status === 'reversed';
          return (
            <div key={tx.id} className={`history-item ${isReversed ? 'is-reversed' : ''}`}>
              <div className="history-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>
                    {tx.txType === 'sale' ? '🛒' : tx.txType === 'payment' ? '💵' : '🧾'}
                  </span>
                  <span className="history-title">
                    {tx.txType === 'sale'
                      ? `Sale: ${tx.customerName || 'Cash'}`
                      : tx.txType === 'payment'
                      ? `Payment: ${tx.customerName}`
                      : `Expense: ${tx.category}`}
                  </span>
                  {isReversed && (
                    <span className="badge badge-reversed">{t.reversedBadge}</span>
                  )}
                </div>
                <span className="history-time">{formatTime(tx.timestamp)}</span>
              </div>

              <div className="history-details">
                {tx.txType === 'sale' && (
                  <div>
                    <span>Total: ₹{tx.total} &nbsp;|&nbsp; Paid: ₹{tx.paid} &nbsp;|&nbsp; Udhaar: ₹{tx.pending}</span>
                    {tx.items && tx.items.length > 0 && (
                      <div style={{ marginTop: '4px', fontSize: '14px', color: 'var(--text-muted)' }}>
                        Items: {tx.items.map(i => `${i.qty} ${i.unit} ${i.name}`).join(', ')}
                      </div>
                    )}
                  </div>
                )}
                {tx.txType === 'payment' && (
                  <div>Received Amount: ₹{tx.amount} ({tx.notes})</div>
                )}
                {tx.txType === 'expense' && (
                  <div>Amount: ₹{tx.amount} - {tx.description}</div>
                )}
                <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>
                  ID: {tx.id}
                </div>
              </div>

              {!isReversed && (
                <div className="history-actions">
                  <button
                    className="btn-undo"
                    onClick={() => setSelectedTx(tx)}
                  >
                    ↩️ {t.undoBtn}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Undo Confirmation Modal */}
      {selectedTx && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <div className="modal-title" style={{ color: 'var(--danger)' }}>
                ⚠️ {t.undoConfirmTitle}
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedTx(null)}>
                ✕
              </button>
            </div>

            <p style={{ fontSize: '16px', marginBottom: '14px', color: 'var(--text-muted)' }}>
              {t.undoConfirmBody}
            </p>

            <div className="confirm-details-list">
              <div className="confirm-row">
                <span className="confirm-label">Transaction ID</span>
                <span className="confirm-val" style={{ fontSize: '15px' }}>{selectedTx.id}</span>
              </div>
              <div className="confirm-row">
                <span className="confirm-label">Details</span>
                <span className="confirm-val">
                  {selectedTx.customerName || selectedTx.category || 'Record'}
                </span>
              </div>
              <div className="confirm-row">
                <span className="confirm-label">Amount</span>
                <span className="confirm-val">₹{selectedTx.total || selectedTx.amount}</span>
              </div>
            </div>

            <div className="action-buttons-group">
              <button className="btn-large btn-danger" onClick={handleConfirmUndo}>
                ↩️ Yes, Reverse & Restore
              </button>
              <button
                className="btn-large btn-secondary"
                onClick={() => setSelectedTx(null)}
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
