import React, { useState, useEffect } from 'react';
import { getTranslation } from '../lib/i18n.js';
import { formatConfirmationPreview } from '../lib/parser.js';
import { speak, VoiceController, parseSpokenConfirmation, isSpeechSupported } from '../lib/speech.js';

export function ConfirmationCard({
  parsed,
  currentLang,
  speechLocale,
  knownCustomers = [],
  onConfirm,
  onCancel
}) {
  const t = getTranslation(currentLang);

  // Editable local state for user adjustments
  const [customer, setCustomer] = useState(parsed.customer || '');
  const [total, setTotal] = useState(parsed.total || 0);
  const [paid, setPaid] = useState(parsed.paid || 0);
  const [items, setItems] = useState(parsed.items || []);
  const [isEditing, setIsEditing] = useState(false);
  const [voiceVoiceStatus, setVoiceStatus] = useState('');

  const computedPending = Math.max(0, (Number(total) || 0) - (Number(paid) || 0));

  const previewText = formatConfirmationPreview({
    ...parsed,
    customer,
    total,
    paid,
    pending: computedPending,
    items
  }, currentLang);

  // Check if customer is unknown
  const isCustomerKnown = customer
    ? knownCustomers.some(c => c.name.toLowerCase() === customer.toLowerCase())
    : true;

  // Speak preview aloud on mount
  useEffect(() => {
    speak(previewText, speechLocale);

    // Also start a gentle voice confirmation listener if speech recognition is available
    let voiceCtrl = null;
    if (isSpeechSupported()) {
      try {
        voiceCtrl = new VoiceController({
          locale: speechLocale,
          onStart: () => setVoiceStatus('Listening for "Yes" or "No"...'),
          onResult: (transcript, isFinal) => {
            const decision = parseSpokenConfirmation(transcript);
            if (decision === 'confirm') {
              handleConfirm();
            } else if (decision === 'cancel') {
              onCancel();
            }
          },
          onError: () => setVoiceStatus(''),
          onEnd: () => setVoiceStatus('')
        });

        // Delay voice recognition start slightly so speech synthesis doesn't trip recognition
        const timer = setTimeout(() => {
          voiceCtrl.start();
        }, 1500);

        return () => {
          clearTimeout(timer);
          if (voiceCtrl) voiceCtrl.abort();
        };
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  const handleConfirm = () => {
    onConfirm({
      ...parsed,
      customer,
      total: Number(total),
      paid: Number(paid),
      pending: computedPending,
      items
    });
  };

  const isHighValue = Number(total) > 10000;
  const isLowConfidence = parsed.confidence < 0.7;

  return (
    <div className="modal-overlay">
      <div className="modal-content-card">
        <div className="modal-header">
          <div className="modal-title">
            <span>📝</span> {t.confirmTitle}
          </div>
          <button className="modal-close-btn" onClick={onCancel} title="Close">
            ✕
          </button>
        </div>

        {isHighValue && (
          <div className="warning-callout">
            ⚠️ {t.highValueWarning}
          </div>
        )}

        {isLowConfidence && !isHighValue && (
          <div className="warning-callout">
            ⚠️ {t.lowConfidenceWarning}
          </div>
        )}

        {!isCustomerKnown && customer && (
          <div className="warning-callout" style={{ backgroundColor: '#e3f2fd', color: '#0d47a1', borderLeftColor: '#1976d2' }}>
            👤 {t.newCustomerPrompt.replace('{name}', customer)}
          </div>
        )}

        <div className="spoken-hint-callout">
          <div style={{ fontWeight: '800', marginBottom: '4px' }}>🔊 {previewText}</div>
          <div style={{ fontSize: '13px', opacity: 0.9 }}>🗣️ {t.spokenConfirmHint}</div>
          {voiceVoiceStatus && <div style={{ fontSize: '13px', marginTop: '4px', fontStyle: 'italic' }}>{voiceVoiceStatus}</div>}
        </div>

        <div className="confirm-details-list">
          {isEditing ? (
            <div>
              <div className="form-group">
                <label className="form-label">{t.customerLabel}</label>
                <input
                  type="text"
                  className="form-input"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Customer Name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t.totalLabel} (₹)</label>
                <input
                  type="number"
                  className="form-input"
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t.paidLabel} (₹)</label>
                <input
                  type="number"
                  className="form-input"
                  value={paid}
                  onChange={(e) => setPaid(e.target.value)}
                />
              </div>
            </div>
          ) : (
            <div>
              <div className="confirm-row">
                <span className="confirm-label">{t.customerLabel}</span>
                <span className="confirm-val">{customer || 'Cash Customer'}</span>
              </div>

              <div className="confirm-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                <span className="confirm-label">{t.itemsLabel}</span>
                <div className="confirm-items-list">
                  {items.length > 0 ? (
                    items.map((it, idx) => (
                      <span key={idx} className="confirm-item-tag">
                        {it.qty} {it.unit} {it.name}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>General Kirana items</span>
                  )}
                </div>
              </div>

              <div className="confirm-row">
                <span className="confirm-label">{t.totalLabel}</span>
                <span className="confirm-val">₹{total}</span>
              </div>

              <div className="confirm-row">
                <span className="confirm-label">{t.paidLabel}</span>
                <span className="confirm-val highlight-paid">₹{paid}</span>
              </div>

              <div className="confirm-row">
                <span className="confirm-label">{t.pendingLabel}</span>
                <span className="confirm-val highlight-credit">₹{computedPending}</span>
              </div>
            </div>
          )}
        </div>

        <div className="action-buttons-group">
          <button className="btn-large btn-primary" onClick={handleConfirm}>
            <span>✅</span> {t.confirmBtn}
          </button>

          <button
            className="btn-large btn-secondary"
            onClick={() => {
              if (!isEditing) {
                setIsEditing(true);
              } else {
                onCancel();
              }
            }}
          >
            <span>✏️</span> {isEditing ? t.cancel : t.editBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
