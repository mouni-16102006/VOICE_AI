import React, { useState } from 'react';
import { LANGUAGES, getTranslation, getLanguageMeta } from '../lib/i18n.js';

export function HomeScreen({
  currentLang,
  voiceMode,
  onChangeVoiceMode,
  translateTargetLang,
  onChangeTranslateTarget,
  onSwapTranslateLangs,
  translationResult,
  onReplayTranslation,
  isListening,
  transcript,
  onStartVoice,
  onStopVoice,
  onSubmitText,
  todaySales,
  pendingCredit,
  lowStockCount,
  todayProfit,
  recentSales,
  onNavigateTab,
  onOpenLanguagePicker,
  onOpenQuickBill,
  onUndoLatest,
  followUpPrompt,
  feedbackMessage,
  isProcessing
}) {
  const t = getTranslation(currentLang);
  const langMeta = getLanguageMeta(currentLang);
  const targetMeta = getLanguageMeta(translateTargetLang);
  const [typedText, setTypedText] = useState('');

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (typedText.trim()) {
      onSubmitText(typedText.trim());
      setTypedText('');
    }
  };

  const quickVoiceSamples = [
    { label: '🛒 Credit Sale (TA)', cmd: 'Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar' },
    { label: '💵 Payment (HI)', cmd: 'Lakshmi ne 200 rupaye diye' },
    { label: '📒 Who Owes?', cmd: 'Yaaru innum kadan kudukkala?' },
    { label: '📊 Top Selling?', cmd: 'Which item sold the most this week?' },
    { label: '↩️ Undo Last', cmd: 'last entry delete' }
  ];

  return (
    <div className="main-view">
      {feedbackMessage && (
        <div className="banner-alert info" style={{ borderRadius: 'var(--radius-md)', marginBottom: '14px' }}>
          <span>📢</span>
          <span>{feedbackMessage}</span>
        </div>
      )}

      {followUpPrompt && (
        <div className="warning-callout" style={{ fontSize: '17px' }}>
          <span>❓ <strong>Follow-up:</strong> {followUpPrompt}</span>
        </div>
      )}

      {/* NEW UI/UX MODEL: Voice Studio Command Center */}
      <section className="voice-studio-card">
        <div className="voice-studio-topbar">
          <button className="studio-lang-chip" onClick={onOpenLanguagePicker}>
            🌐 {langMeta.native} · {langMeta.speechLocale} ▾
          </button>
          <span className="studio-status-pill">● {voiceMode === 'translate' ? 'VOICE TRANSLATE' : 'SHOP AI'}</span>
        </div>

        {/* Mode Switcher: Shop Manager vs Gemini-Style Voice Translate */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '12px' }}>
          <button
            type="button"
            className="studio-lang-chip"
            style={{
              background: voiceMode === 'shop' ? '#ffffff' : 'rgba(255,255,255,0.12)',
              color: voiceMode === 'shop' ? 'var(--primary-dark)' : '#ffffff'
            }}
            onClick={() => onChangeVoiceMode('shop')}
          >
            🏪 Shop Manager
          </button>
          <button
            type="button"
            className="studio-lang-chip"
            style={{
              background: voiceMode === 'translate' ? '#ffffff' : 'rgba(255,255,255,0.12)',
              color: voiceMode === 'translate' ? 'var(--primary-dark)' : '#ffffff'
            }}
            onClick={() => onChangeVoiceMode('translate')}
          >
            🗣️ Voice Translate
          </button>
        </div>

        {voiceMode === 'translate' && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <button type="button" className="studio-lang-chip" onClick={onOpenLanguagePicker}>
              From: {langMeta.native}
            </button>
            <button type="button" className="studio-lang-chip" onClick={onSwapTranslateLangs} title="Swap languages">
              ⇄
            </button>
            <select
              className="studio-lang-chip"
              value={translateTargetLang}
              onChange={(e) => onChangeTranslateTarget(e.target.value)}
              style={{ color: '#fff', background: 'rgba(0,0,0,0.28)' }}
              title="Translate To Language"
            >
              {LANGUAGES.filter(l => l.code !== 'auto').map(l => (
                <option key={l.code} value={l.code} style={{ color: '#111', background: '#fff' }}>
                  To: {l.native} ({l.englishName})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mic-button-wrapper">
          <button
            className={`mic-btn-giant ${isListening ? 'listening' : ''}`}
            onClick={isListening ? onStopVoice : onStartVoice}
            disabled={isProcessing}
            title={isListening ? 'Tap to stop' : 'Tap to speak'}
          >
            {isListening ? '⏹️' : '🎙️'}
          </button>
        </div>

        {isListening && (
          <div className="waveform-bars" aria-hidden="true">
            <span className="waveform-bar" />
            <span className="waveform-bar" />
            <span className="waveform-bar" />
            <span className="waveform-bar" />
            <span className="waveform-bar" />
          </div>
        )}

        <div className="mic-instruction-label">
          {isProcessing
            ? t.processing
            : isListening
            ? t.listening
            : voiceMode === 'translate'
            ? `Speak to Translate (${langMeta.native} → ${targetMeta.native})`
            : t.tapToSpeak}
        </div>
        <div className="mic-subhint">
          {voiceMode === 'translate'
            ? 'e.g. "Hello", "How much?", "Give me 2 kg rice", "Thank you"'
            : langMeta.sampleCommand}
        </div>

        <form className="text-fallback-form" onSubmit={handleTextSubmit}>
          <input
            type="text"
            className="text-fallback-input"
            value={typedText}
            onChange={(e) => setTypedText(e.target.value)}
            placeholder={voiceMode === 'translate' ? `Type or speak to translate into ${targetMeta.native}...` : t.textFallbackPlaceholder}
          />
          <button type="submit" className="text-fallback-submit">
            {voiceMode === 'translate' ? 'Translate' : t.quickSend}
          </button>
        </form>
      </section>

      {/* Gemini-Style Voice Translation Result Card */}
      {voiceMode === 'translate' && translationResult && (
        <div className="live-transcript-card" style={{ borderStyle: 'solid', borderColor: 'var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span className="transcript-badge">
              🗣️ {translationResult.engine === 'gemini' ? 'GEMINI VOICE TRANSLATION' : 'VOICE TRANSLATION'} ({getLanguageMeta(translationResult.targetLang).native})
            </span>
            <button
              type="button"
              className="btn-small-pay"
              style={{ minHeight: '34px', padding: '0 12px', fontSize: '14px' }}
              onClick={onReplayTranslation}
            >
              🔊 Speak
            </button>
          </div>
          <div style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            “{translationResult.sourceText}”
          </div>
          <div className="transcript-text" style={{ color: 'var(--primary)' }}>
            {translationResult.translatedText}
          </div>
        </div>
      )}

      {(isListening || transcript) && (
        <div className="live-transcript-card">
          <span className="transcript-badge">
            {isListening ? '● LIVE TRANSCRIPT' : 'LAST COMMAND'}
          </span>
          <div className="transcript-text">
            {transcript || (isListening ? 'Listening for speech...' : '')}
          </div>
        </div>
      )}

      {/* Bento 4-KPI Grid */}
      <div className="kpi-cards-grid">
        <div className="kpi-card sales" onClick={() => onNavigateTab('reports')}>
          <div className="kpi-header">
            <span className="kpi-title">{t.kpiTodaySales}</span>
            <span className="kpi-icon">💰</span>
          </div>
          <div className="kpi-value">₹{todaySales.toLocaleString('en-IN')}</div>
        </div>

        <div className="kpi-card credit" onClick={() => onNavigateTab('udhaar')}>
          <div className="kpi-header">
            <span className="kpi-title">{t.kpiPendingCredit}</span>
            <span className="kpi-icon">📒</span>
          </div>
          <div className="kpi-value">₹{pendingCredit.toLocaleString('en-IN')}</div>
        </div>

        <div className="kpi-card stock" onClick={() => onNavigateTab('stock')}>
          <div className="kpi-header">
            <span className="kpi-title">{t.kpiLowStock}</span>
            <span className="kpi-icon">⚠️</span>
          </div>
          <div className="kpi-value">
            {lowStockCount} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>{t.itemsCount}</span>
          </div>
        </div>

        <div className="kpi-card profit" onClick={() => onNavigateTab('reports')}>
          <div className="kpi-header">
            <span className="kpi-title">{t.kpiNetProfit}</span>
            <span className="kpi-icon">📈</span>
          </div>
          <div className="kpi-value">₹{todayProfit.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/* Quick Shop Actions */}
      <div className="section-mini-title">
        <span>⚡ {t.quickActionsTitle}</span>
      </div>
      <div className="quick-actions-grid">
        <button className="quick-action-tile accent" onClick={onOpenQuickBill}>
          <span>🧾</span>
          <span>{t.quickBillBtn}</span>
        </button>
        <button className="quick-action-tile" onClick={() => onNavigateTab('suppliers')}>
          <span>🏭</span>
          <span>{t.suppliersExpensesBtn}</span>
        </button>
        <button className="quick-action-tile" onClick={onOpenLanguagePicker}>
          <span>🇮🇳</span>
          <span>{t.allLanguagesBtn}</span>
        </button>
      </div>

      {/* Tap-to-Try Multilingual Voice Samples */}
      <div className="section-mini-title">
        <span>💬 {t.trySayingTitle}</span>
      </div>
      <div className="chips-scroll-row">
        {quickVoiceSamples.map((sample, idx) => (
          <button
            key={idx}
            className="voice-chip-btn"
            onClick={() => onSubmitText(sample.cmd)}
            title={sample.cmd}
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* Recent Activity Strip */}
      {recentSales && recentSales.length > 0 && (
        <>
          <div className="section-mini-title">
            <span>🕒 {t.recentActivityTitle}</span>
            <button
              onClick={() => onNavigateTab('history')}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '700', cursor: 'pointer', fontSize: '13px' }}
            >
              View All →
            </button>
          </div>
          <div className="ledger-list">
            {recentSales.slice(0, 3).map(sale => (
              <div key={sale.id} className="ledger-item-card" style={{ padding: '12px 14px' }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '17px' }}>
                    {sale.customerName || 'Cash Customer'}
                    {sale.status === 'reversed' && <span className="badge badge-reversed" style={{ marginLeft: '8px' }}>REVERSED</span>}
                  </div>
                  <div className="customer-meta">
                    Paid ₹{sale.paid} · Udhaar ₹{sale.pending}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontWeight: '800', fontSize: '18px' }}>₹{sale.total}</span>
                  {sale.status !== 'reversed' && (
                    <button
                      className="btn-undo"
                      style={{ minHeight: '36px', padding: '0 10px', fontSize: '13px' }}
                      onClick={() => onUndoLatest(sale.id)}
                    >
                      ↩️
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
