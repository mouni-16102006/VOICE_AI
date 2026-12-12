import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';

export function UdhaarScreen({
  customers,
  currentLang,
  onRecordPayment,
  totalPendingCredit
}) {
  const t = getTranslation(currentLang);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // Sorted highest pending amount first
  const sortedCustomers = [...customers]
    .filter(c => (Number(c.pendingCredit) || 0) > 0 || (searchTerm && c.name.toLowerCase().includes(searchTerm.toLowerCase())))
    .sort((a, b) => (Number(b.pendingCredit) || 0) - (Number(a.pendingCredit) || 0));

  const handleOpenPayment = (customer) => {
    setSelectedCustomer(customer);
    setPaymentAmount(customer.pendingCredit ? String(customer.pendingCredit) : '');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (selectedCustomer && Number(paymentAmount) > 0) {
      onRecordPayment(selectedCustomer.name, Number(paymentAmount));
      setSelectedCustomer(null);
      setPaymentAmount('');
    }
  };

  const handleRemind = (customer) => {
    const msg = `Namaste ${customer.name}, friendly reminder from ${t.shopName} (via LanAI): Your pending Udhaar balance is ₹${customer.pendingCredit}. Thank you!`;
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    setToastMsg(t.reminderCopied.replace('{name}', customer.name).replace('{amount}', customer.pendingCredit));
    setTimeout(() => setToastMsg(''), 3500);
  };

  return (
    <div className="main-view">
      <div className="screen-header">
        <div>
          <h1 className="screen-title">{t.udhaarTitle}</h1>
          <p className="screen-subtitle">{t.udhaarSubtitle}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{t.totalCreditOutstanding}</div>
          <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--accent)' }}>
            ₹{totalPendingCredit.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="banner-alert info" style={{ borderRadius: 'var(--radius-md)', marginBottom: '12px' }}>
          <span>📲</span>
          <span>{toastMsg}</span>
        </div>
      )}

      <div style={{ marginBottom: '14px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="🔍 Search customer name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="ledger-list">
        {sortedCustomers.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
            {t.noCreditFound}
          </div>
        ) : (
          sortedCustomers.map((c) => (
            <div key={c.id} className="ledger-item-card">
              <div>
                <div className="customer-name">{c.name}</div>
                <div className="customer-meta">Phone: {c.phone || 'Not registered'}</div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div className="credit-amount">₹{(Number(c.pendingCredit) || 0).toLocaleString('en-IN')}</div>
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', marginTop: '6px' }}>
                  <button
                    className="btn-small-outline"
                    onClick={() => handleRemind(c)}
                    title="Copy payment reminder"
                  >
                    📲 {t.remindBtn}
                  </button>
                  <button
                    className="btn-small-pay"
                    onClick={() => handleOpenPayment(c)}
                  >
                    💳 {t.recordPaymentBtn}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedCustomer && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <div className="modal-title">
                {t.paymentModalTitle} {selectedCustomer.name}
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedCustomer(null)}>
                ✕
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label className="form-label">
                  Current Pending Udhaar: ₹{selectedCustomer.pendingCredit}
                </label>
                <input
                  type="number"
                  className="form-input"
                  placeholder={t.amountPlaceholder}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  autoFocus
                  required
                  min="1"
                  max={Math.max(100000, selectedCustomer.pendingCredit * 2)}
                />
              </div>

              <div className="action-buttons-group">
                <button type="submit" className="btn-large btn-primary">
                  💾 {t.save} Payment
                </button>
                <button
                  type="button"
                  className="btn-large btn-secondary"
                  onClick={() => setSelectedCustomer(null)}
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
