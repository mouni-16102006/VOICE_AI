import React, { useState } from 'react';
import { getTranslation } from '../lib/i18n.js';

export function InventoryScreen({
  products,
  currentLang,
  onAddProduct,
  onUpdateProduct
}) {
  const t = getTranslation(currentLang);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showLowOnly, setShowLowOnly] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Grocery',
    price: '',
    costPrice: '',
    stock: '',
    minStock: '10',
    unit: 'kg'
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Grocery',
      price: '',
      costPrice: '',
      stock: '',
      minStock: '10',
      unit: 'kg'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category || 'Grocery',
      price: String(product.price),
      costPrice: String(product.costPrice || ''),
      stock: String(product.stock),
      minStock: String(product.minStock),
      unit: product.unit || 'kg'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, {
        name: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price) || 0,
        costPrice: Number(formData.costPrice) || 0,
        stock: Number(formData.stock) || 0,
        minStock: Number(formData.minStock) || 0,
        unit: formData.unit
      });
    } else {
      onAddProduct({
        name: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price) || 0,
        costPrice: Number(formData.costPrice) || 0,
        stock: Number(formData.stock) || 0,
        minStock: Number(formData.minStock) || 0,
        unit: formData.unit
      });
    }
    setIsModalOpen(false);
  };

  const handleQuickAdjust = (product, change) => {
    const newStock = Math.max(0, Number(product.stock) + change);
    onUpdateProduct(product.id, { stock: newStock });
  };

  const filtered = products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const isLow = Number(p.stock) <= Number(p.minStock);
    return matchesSearch && (!showLowOnly || isLow);
  });

  return (
    <div className="main-view">
      <div className="screen-header">
        <div>
          <h1 className="screen-title">{t.stockTitle}</h1>
          <p className="screen-subtitle">{t.stockSubtitle}</p>
        </div>
        <button className="btn-large btn-primary" style={{ minHeight: '44px', padding: '0 16px' }} onClick={handleOpenAdd}>
          {t.addProductBtn}
        </button>
      </div>

      {/* Filter Pills */}
      <div className="reports-timeframe-selector" style={{ marginBottom: '12px' }}>
        <button
          className={`timeframe-btn ${!showLowOnly ? 'active' : ''}`}
          onClick={() => setShowLowOnly(false)}
        >
          {t.filterAll} ({products.length})
        </button>
        <button
          className={`timeframe-btn ${showLowOnly ? 'active' : ''}`}
          onClick={() => setShowLowOnly(true)}
        >
          ⚠️ {t.filterLowStock} ({products.filter(p => Number(p.stock) <= Number(p.minStock)).length})
        </button>
      </div>

      <div style={{ marginBottom: '14px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="🔍 Search products by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="ledger-list">
        {filtered.map((p) => {
          const isLow = Number(p.stock) <= Number(p.minStock);
          return (
            <div key={p.id} className={`ledger-item-card ${isLow ? 'low-stock' : ''}`}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <div className="customer-name">{p.name}</div>
                  {isLow ? (
                    <span className="badge badge-danger">{t.lowStockBadge}</span>
                  ) : (
                    <span className="badge badge-success">{t.inStockBadge}</span>
                  )}
                </div>
                <div className="customer-meta">
                  ₹{p.price} / {p.unit} &nbsp;|&nbsp; {t.minLevel}: {p.minStock} {p.unit}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <div style={{ fontSize: '20px', fontWeight: '800' }}>
                  {p.stock} <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{p.unit}</span>
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {isLow && (
                    <button
                      className="btn-small-pay"
                      style={{ minHeight: '36px', padding: '0 10px', fontSize: '13px', backgroundColor: 'var(--accent)' }}
                      onClick={() => handleQuickAdjust(p, 10)}
                      title="Quick Restock +10"
                    >
                      {t.quickRestockBtn}
                    </button>
                  )}
                  <button
                    className="btn-undo"
                    style={{ minHeight: '36px', padding: '0 10px', fontSize: '14px' }}
                    onClick={() => handleQuickAdjust(p, -1)}
                    title="Deduct 1"
                  >
                    - 1
                  </button>
                  <button
                    className="btn-undo"
                    style={{ minHeight: '36px', padding: '0 10px', fontSize: '14px', color: 'var(--mint)', borderColor: 'var(--mint)' }}
                    onClick={() => handleQuickAdjust(p, 1)}
                    title="Add 1"
                  >
                    + 1
                  </button>
                  <button
                    className="btn-undo"
                    style={{ minHeight: '36px', padding: '0 10px', fontSize: '14px', color: 'var(--text-main)', borderColor: 'var(--card-border)' }}
                    onClick={() => handleOpenEdit(p)}
                  >
                    ✏️
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <div className="modal-title">
                {editingProduct ? t.editStock : t.addProductBtn}
              </div>
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">{t.productName}</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g. Arisi (Rice)"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">{t.price}</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t.costPrice}</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.costPrice}
                    onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">{t.stockLevel}</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t.minLevel}</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.minStock}
                    onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Unit</label>
                  <select
                    className="form-input"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  >
                    <option value="kg">kg</option>
                    <option value="packet">packet</option>
                    <option value="litre">litre</option>
                    <option value="piece">piece</option>
                    <option value="box">box</option>
                    <option value="bag">bag</option>
                  </select>
                </div>
              </div>

              <div className="action-buttons-group">
                <button type="submit" className="btn-large btn-primary">
                  💾 {t.saveProduct}
                </button>
                <button
                  type="button"
                  className="btn-large btn-secondary"
                  onClick={() => setIsModalOpen(false)}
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
