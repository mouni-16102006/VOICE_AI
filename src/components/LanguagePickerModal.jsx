import React, { useState } from 'react';
import { LANGUAGES, getTranslation } from '../lib/i18n.js';

export function LanguagePickerModal({ currentLang, onSelect, onClose }) {
  const t = getTranslation(currentLang);
  const [search, setSearch] = useState('');

  const filtered = LANGUAGES.filter(lang => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      lang.native.toLowerCase().includes(q) ||
      lang.englishName.toLowerCase().includes(q) ||
      lang.region.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-title">🌐 {t.langPickerTitle}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {t.langPickerSubtitle}
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} title="Close">
            ✕
          </button>
        </div>

        <input
          type="text"
          className="form-input"
          placeholder={t.langSearchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />

        <div className="lang-grid">
          {filtered.map((lang) => {
            const isSelected = currentLang === lang.code;
            return (
              <button
                key={lang.code}
                className={`lang-tile ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onSelect(lang.code);
                  onClose();
                }}
              >
                <div className="lang-tile-native">{lang.native}</div>
                <div className="lang-tile-eng">
                  {lang.englishName} · {lang.speechLocale}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
