import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';

export function QuickBillModal({ products, customers, currentLang, onSaveSale, onClose }) {
  const t = getTranslation(currentLang);
  const [cart, setCart] = useState({});
  const [customerName, setCustomerName] = useState('Ramesh');
  const [paidInput, setPaidInput] = useState('');

  const adjustQty = (prod, delta) => {
    setCart(prev => {
      const current = prev[prod.id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[prod.id];
        return copy;
      }
      return { ...prev, [prod.id]: next };
    });
  };

  const cartItems = products
    .filter(p => cart[p.id] > 0)
    .map(p => ({
      name: p.name,
      qty: cart[p.id],
      unit: p.unit,
      price: p.price,
      total: p.price * cart[p.id]
    }));

  const total = cartItems.reduce((sum, item) => sum + item.total, 0);
  const paid = paidInput === '' ? total : Math.max(0, Number(paidInput) || 0);
  const pending = Math.max(0, total - paid);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (total <= 0) return;
    onSaveSale({
      customer: customerName.trim() || 'Cash Customer',
      items: cartItems,
      total,
      paid,
      pending
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">🧾 {t.quickBillBtn}</div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t.customerLabel}</label>
            <input
              type="text"
              className="form-input"
              list="quickbill-customers"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer name (or Cash Customer)"
            />
            <datalist id="quickbill-customers">
              {customers.map(c => (
                <option key={c.id} value={c.name} />
              ))}
            </datalist>
          </div>

          <div className="form-label" style={{ marginBottom: '8px' }}>Tap Items to Add</div>
          <div style={{ maxHeight: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
            {products.map(prod => {
              const qty = cart[prod.id] || 0;
              return (
                <div key={prod.id} className="ledger-item-card" style={{ padding: '10px 12px' }}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '16px' }}>{prod.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      ₹{prod.price} / {prod.unit} · Stock: {prod.stock}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn-small-outline"
                      style={{ minHeight: '38px', padding: '0 12px' }}
                      onClick={() => adjustQty(prod, -1)}
                    >
                      −
                    </button>
                    <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: '800' }}>{qty}</span>
                    <button
                      type="button"
                      className="btn-small-pay"
                      style={{ minHeight: '38px', padding: '0 12px' }}
                      onClick={() => adjustQty(prod, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="confirm-details-list">
            <div className="confirm-row">
              <span className="confirm-label">{t.totalLabel}</span>
              <span className="confirm-val">₹{total}</span>
            </div>
            <div className="form-group" style={{ marginTop: '8px', marginBottom: '6px' }}>
              <label className="form-label">{t.paidLabel} (leave blank for Full Paid)</label>
              <input
                type="number"
                className="form-input"
                placeholder={`₹${total}`}
                value={paidInput}
                onChange={(e) => setPaidInput(e.target.value)}
                min="0"
              />
            </div>
            <div className="confirm-row">
              <span className="confirm-label">{t.pendingLabel}</span>
              <span className="confirm-val highlight-credit">₹{pending}</span>
            </div>
          </div>

          <div className="action-buttons-group">
            <button type="submit" className="btn-large btn-primary" disabled={total <= 0}>
              ✅ Save Bill (₹{total})
            </button>
            <button type="button" className="btn-large btn-secondary" onClick={onClose}>
              {t.cancel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
