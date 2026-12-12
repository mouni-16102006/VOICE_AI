import React from 'react';
import { getTranslation } from '../lib/i18n.js';

export function BottomNav({ activeTab, onTabChange, currentLang }) {
  const t = getTranslation(currentLang);

  const tabs = [
    { id: 'home', icon: '🎙️', label: t.navHome },
    { id: 'udhaar', icon: '📒', label: t.navUdhaar },
    { id: 'stock', icon: '📦', label: t.navStock },
    { id: 'reports', icon: '📊', label: t.navReports },
    { id: 'history', icon: '⏱️', label: t.navHistory }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`nav-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="nav-tab-icon">{tab.icon}</span>
          <span className="nav-tab-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
