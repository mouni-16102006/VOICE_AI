import React from 'react';
import { getTranslation, getLanguageMeta } from '../lib/i18n.js';

const THEMES = [
  { id: 'cherry', label: '🍒 Cherry' },
  { id: 'indigo', label: '🎨 Indigo' },
  { id: 'midnight', label: '🌙 Dark' },
  { id: 'emerald', label: '🌿 Emerald' }
];

export function Header({
  currentLang,
  currentTheme,
  onOpenLanguagePicker,
  onCycleTheme,
  onResetDemoData,
  storageWarning,
  isMicSupported
}) {
  const t = getTranslation(currentLang);
  const langMeta = getLanguageMeta(currentLang);
  const themeMeta = THEMES.find(th => th.id === currentTheme) || THEMES[0];

  return (
    <>
      <header className="app-header">
        <div className="brand-wrapper">
          <div className="brand-title">
            <img src="/lanai-logo.png" alt="LanAI Logo" className="brand-logo-img" />
            <span>{t.appTitle}</span>
            <span className="logo-badge">ALL INDIA</span>
          </div>
          <div className="brand-subtitle">{t.tagline}</div>
        </div>

        <div className="header-controls">
          <button
            className="header-pill-btn"
            onClick={onOpenLanguagePicker}
            title="Select Language (22+ Indian Languages)"
          >
            <span>🌐</span>
            <span>{langMeta.native}</span>
          </button>

          <button
            className="header-pill-btn"
            onClick={onCycleTheme}
            title="Switch UI Theme"
          >
            <span>{themeMeta.label}</span>
          </button>

          <button
            className="header-icon-btn"
            onClick={onResetDemoData}
            title={t.resetDemoData}
          >
            🔄
          </button>
        </div>
      </header>

      {!isMicSupported && (
        <div className="banner-alert warning">
          <span>⚠️</span>
          <span>{t.micUnsupportedBanner}</span>
        </div>
      )}

      {storageWarning && (
        <div className="banner-alert info">
          <span>ℹ️</span>
          <span>{storageWarning}</span>
        </div>
      )}
    </>
  );
}
