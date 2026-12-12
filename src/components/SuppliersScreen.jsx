import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';

export function SuppliersScreen({
  suppliers,
  expenses,
  currentLang,
  onAddExpense,
  onAddSupplier
}) {
  const t = getTranslation(currentLang);
  const [activeTab, setActiveTab] = useState('expenses'); // 'expenses' | 'suppliers'
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);

  const [expenseForm, setExpenseForm] = useState({ category: 'Tea & Snacks', description: '', amount: '' });
  const [supplierForm, setSupplierForm] = useState({ name: '', phone: '', category: 'Groceries' });

  const handleExpenseSubmit = (e) => {
    e.preventDefault();
    if (Number(expenseForm.amount) > 0) {
      onAddExpense({
        category: expenseForm.category,
        description: expenseForm.description || expenseForm.category,
        amount: Number(expenseForm.amount)
      });
      setIsExpenseModalOpen(false);
      setExpenseForm({ category: 'Tea & Snacks', description: '', amount: '' });
    }
  };

  const handleSupplierSubmit = (e) => {
    e.preventDefault();
    if (supplierForm.name.trim()) {
      onAddSupplier({
        name: supplierForm.name.trim(),
        phone: supplierForm.phone,
        category: supplierForm.category,
        balance: 0
      });
      setIsSupplierModalOpen(false);
      setSupplierForm({ name: '', phone: '', category: 'Groceries' });
    }
  };

  return (
    <div className="main-view">
      <div className="screen-header">
        <div>
          <h1 className="screen-title">{t.suppliersTitle}</h1>
        </div>
      </div>

      <div className="reports-timeframe-selector">
        <button
          className={`timeframe-btn ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setActiveTab('expenses')}
        >
          🧾 Daily Expenses
        </button>
        <button
          className={`timeframe-btn ${activeTab === 'suppliers' ? 'active' : ''}`}
          onClick={() => setActiveTab('suppliers')}
        >
          🏭 Suppliers Khata
        </button>
      </div>

      {activeTab === 'expenses' ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
            <button className="btn-large btn-primary" style={{ minHeight: '44px', padding: '0 16px' }} onClick={() => setIsExpenseModalOpen(true)}>
              {t.addExpenseBtn}
            </button>
          </div>

          <div className="ledger-list">
            {expenses.map((exp) => (
              <div key={exp.id} className="ledger-item-card">
                <div>
                  <div className="customer-name">{exp.category}</div>
                  <div className="customer-meta">{exp.description}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="credit-amount" style={{ color: 'var(--danger)' }}>
                    ₹{exp.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
            <button className="btn-large btn-primary" style={{ minHeight: '44px', padding: '0 16px' }} onClick={() => setIsSupplierModalOpen(true)}>
              {t.addSupplierBtn}
            </button>
          </div>

          <div className="ledger-list">
            {suppliers.map((sup) => (
              <div key={sup.id} className="ledger-item-card">
                <div>
                  <div className="customer-name">{sup.name}</div>
                  <div className="customer-meta">Phone: {sup.phone || 'N/A'} &nbsp;|&nbsp; {sup.category}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="customer-meta">Balance</div>
                  <div className="credit-amount" style={{ fontSize: '18px' }}>₹{sup.balance || 0}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {isExpenseModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <div className="modal-title">Record Shop Expense</div>
              <button className="modal-close-btn" onClick={() => setIsExpenseModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleExpenseSubmit}>
              <div className="form-group">
                <label className="form-label">{t.expenseCategory}</label>
                <select
                  className="form-input"
                  value={expenseForm.category}
                  onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                >
                  <option value="Tea & Snacks">Tea & Snacks</option>
                  <option value="Electricity">Electricity Bill</option>
                  <option value="Rent">Shop Rent</option>
                  <option value="Transport">Auto / Transport</option>
                  <option value="Helper Wages">Helper Wages</option>
                  <option value="Packaging">Plastic / Bags</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  value={expenseForm.description}
                  onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                  placeholder="e.g. Morning chai for helper"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t.expenseAmount}</label>
                <input
                  type="number"
                  className="form-input"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  required
                  autoFocus
                />
              </div>

              <div className="action-buttons-group">
                <button type="submit" className="btn-large btn-primary">💾 Save Expense</button>
                <button type="button" className="btn-large btn-secondary" onClick={() => setIsExpenseModalOpen(false)}>{t.cancel}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Supplier Modal */}
      {isSupplierModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <div className="modal-title">{t.addSupplierBtn}</div>
              <button className="modal-close-btn" onClick={() => setIsSupplierModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSupplierSubmit}>
              <div className="form-group">
                <label className="form-label">Supplier Business Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={supplierForm.name}
                  onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })}
                  required
                  autoFocus
                  placeholder="e.g. Murugan Wholesale"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  value={supplierForm.phone}
                  onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })}
                  placeholder="e.g. 9840112345"
                />
              </div>
              <div className="action-buttons-group">
                <button type="submit" className="btn-large btn-primary">💾 Save Supplier</button>
                <button type="button" className="btn-large btn-secondary" onClick={() => setIsSupplierModalOpen(false)}>{t.cancel}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
