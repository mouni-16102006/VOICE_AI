import React, { useState, useEffect, useRef } from 'react';
import {
  initDb,
  resetDemoData,
  getCustomers,
  getProducts,
  getSuppliers,
  getSales,
  getExpenses,
  getPayments,
  getSettings,
  saveSettings,
  addProduct as dbAddProduct,
  updateProduct as dbUpdateProduct,
  addSupplier as dbAddSupplier
} from './lib/db.js';
import {
  applySale,
  applyPayment,
  applyExpense,
  undoTransaction,
  getTodaySales,
  getTotalPendingCredit,
  getLowStockItems,
  getTopDebtors,
  getReports
} from './lib/ledger.js';
import {
  getFollowUpQuestion,
  parseWithOptionalLlm
} from './lib/parser.js';
import {
  VoiceController,
  speak,
  isSpeechSupported,
  getSpeechLocale
} from './lib/speech.js';
import {
  formatReply,
  detectCommandLanguage,
  getLanguageMeta
} from './lib/i18n.js';
import { translateWithGeminiOrOffline } from './lib/translator.js';

import { Header } from './components/Header.jsx';
import { BottomNav } from './components/BottomNav.jsx';
import { HomeScreen } from './components/HomeScreen.jsx';
import { UdhaarScreen } from './components/UdhaarScreen.jsx';
import { InventoryScreen } from './components/InventoryScreen.jsx';
import { ReportsScreen } from './components/ReportsScreen.jsx';
import { HistoryScreen } from './components/HistoryScreen.jsx';
import { SuppliersScreen } from './components/SuppliersScreen.jsx';
import { ConfirmationCard } from './components/ConfirmationCard.jsx';
import { LanguagePickerModal } from './components/LanguagePickerModal.jsx';
import { QuickBillModal } from './components/QuickBillModal.jsx';

const THEME_ORDER = ['cherry', 'indigo', 'midnight', 'emerald'];

export default function App() {
  const [dbStatus, setDbStatus] = useState({ isStorageAvailable: true, storageErrorMessage: null });
  const [currentLang, setCurrentLang] = useState('auto');
  const [lastLocale, setLastLocale] = useState('en-IN');
  const [lastDetectedLang, setLastDetectedLang] = useState('en');
  const [currentTheme, setCurrentTheme] = useState('cherry');
  const [activeTab, setActiveTab] = useState('home');

  // Modals
  const [isLangPickerOpen, setIsLangPickerOpen] = useState(false);
  const [isQuickBillOpen, setIsQuickBillOpen] = useState(false);

  // Entities
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [payments, setPayments] = useState([]);

  // Voice & Interaction states
  const [voiceMode, setVoiceMode] = useState('shop'); // 'shop' | 'translate'
  const [translateTargetLang, setTranslateTargetLang] = useState('hi');
  const [translationResult, setTranslationResult] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [pendingConfirmation, setPendingConfirmation] = useState(null);
  const [pendingFollowUpContext, setPendingFollowUpContext] = useState(null);
  const [followUpPrompt, setFollowUpPrompt] = useState(null);

  const voiceControllerRef = useRef(null);
  const processInputRef = useRef(null);
  const pendingConfirmRef = useRef(null);

  pendingConfirmRef.current = pendingConfirmation;

  const refreshData = () => {
    setCustomers(getCustomers());
    setProducts(getProducts());
    setSuppliers(getSuppliers());
    setSales(getSales());
    setExpenses(getExpenses());
    setPayments(getPayments());
  };

  useEffect(() => {
    const status = initDb();
    setDbStatus(status);
    const settings = getSettings();
    if (settings) {
      if (settings.language) setCurrentLang(settings.language);
      if (settings.lastLocale) setLastLocale(settings.lastLocale);
      if (settings.themeVersion !== 2) {
        setCurrentTheme('cherry');
        saveSettings({ ...settings, theme: 'cherry', themeVersion: 2 });
      } else if (settings.theme) {
        setCurrentTheme(settings.theme);
      }
    }
    refreshData();
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', currentTheme);
    }
  }, [currentTheme]);

  // Effective language for all replies (UI text + speech synthesis):
  // If user selected a specific language, always reply in that language.
  // If 'auto', use the auto-detected language of the latest command.
  const effectiveReplyLang = currentLang === 'auto' ? lastDetectedLang : currentLang;
  const speechLocale = getSpeechLocale(currentLang === 'auto' ? lastDetectedLang : currentLang, lastLocale);

  const handleLanguageChange = (newLang) => {
    setCurrentLang(newLang);
    const nextLocale = newLang === 'auto' ? lastLocale : getSpeechLocale(newLang, lastLocale);
    if (newLang !== 'auto') {
      setLastLocale(nextLocale);
      setLastDetectedLang(newLang);
    }
    saveSettings({
      ...getSettings(),
      language: newLang,
      lastLocale: nextLocale,
      hasPickedLanguage: true
    });
    if (voiceControllerRef.current) {
      voiceControllerRef.current.setLocale(nextLocale);
    }
    const meta = getLanguageMeta(newLang);
    const replyLang = newLang === 'auto' ? lastDetectedLang : newLang;
    const msg = formatReply(replyLang, 'langSwitched', { name: meta.native });
    setFeedbackMessage(msg);
    speak(msg, nextLocale);
  };

  const handleCycleTheme = () => {
    const idx = THEME_ORDER.indexOf(currentTheme);
    const nextTheme = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setCurrentTheme(nextTheme);
    saveSettings({ ...getSettings(), theme: nextTheme });
  };

  const handleResetDemoData = () => {
    resetDemoData();
    refreshData();
    const msg = formatReply(effectiveReplyLang, 'demoReset');
    setFeedbackMessage(msg);
    speak(msg, speechLocale);
  };

  useEffect(() => {
    if (isSpeechSupported()) {
      voiceControllerRef.current = new VoiceController({
        locale: speechLocale,
        onStart: () => {
          setIsListening(true);
          setLiveTranscript('');
        },
        onResult: (text, isFinal) => {
          setLiveTranscript(text);
          if (isFinal && processInputRef.current) {
            processInputRef.current(text);
          }
        },
        onError: (err) => {
          setIsListening(false);
          setFeedbackMessage(err.message);
        },
        onEnd: (finalText) => {
          setIsListening(false);
          if (finalText && !pendingConfirmRef.current && processInputRef.current) {
            processInputRef.current(finalText);
          }
        }
      });
    }

    return () => {
      if (voiceControllerRef.current) {
        voiceControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    if (voiceControllerRef.current) {
      voiceControllerRef.current.setLocale(speechLocale);
    }
  }, [speechLocale]);

  const startVoiceInput = () => {
    setFeedbackMessage('');
    if (voiceControllerRef.current) {
      voiceControllerRef.current.start();
    }
  };

  const stopVoiceInput = () => {
    if (voiceControllerRef.current) {
      voiceControllerRef.current.stop();
    }
    setIsListening(false);
  };

  const handleProcessInput = async (inputText) => {
    if (!inputText || !inputText.trim()) return;
    setIsProcessing(true);
    setLiveTranscript(inputText);

    let fullInput = inputText.trim();
    if (pendingFollowUpContext) {
      fullInput = `${pendingFollowUpContext.originalText}, ${inputText.trim()}`;
      setPendingFollowUpContext(null);
      setFollowUpPrompt(null);
    }

    // Selected language always wins; in 'auto' mode detect from latest command
    const replyLang = currentLang === 'auto'
      ? detectCommandLanguage(fullInput, 'auto', lastDetectedLang)
      : currentLang;
    if (currentLang === 'auto') {
      setLastDetectedLang(replyLang);
    }
    const replyLocale = getSpeechLocale(replyLang, lastLocale);

    try {
      // Gemini-style Voice Translate mode
      if (voiceMode === 'translate') {
        const sourceLang = currentLang === 'auto'
          ? detectCommandLanguage(fullInput, 'auto', lastDetectedLang)
          : currentLang;
        const targetLang = translateTargetLang === 'auto' ? 'en' : translateTargetLang;
        const res = await translateWithGeminiOrOffline(fullInput, sourceLang, targetLang);
        const targetLocale = getSpeechLocale(res.targetLang, 'en-IN');
        setTranslationResult({
          sourceText: fullInput,
          translatedText: res.translatedText,
          targetLang: res.targetLang,
          engine: res.engine
        });
        speak(res.translatedText, targetLocale);
        setIsProcessing(false);
        return;
      }

      const parsed = await parseWithOptionalLlm(fullInput, customers, products);

      if (parsed.intent === 'sale' && parsed.missing && parsed.missing.length > 0) {
        const question = getFollowUpQuestion(parsed, replyLang);
        setFollowUpPrompt(question);
        setPendingFollowUpContext({ originalText: fullInput, partialParsed: parsed });
        speak(question, replyLocale);
        setIsProcessing(false);
        return;
      }

      switch (parsed.intent) {
        case 'undo': {
          handleUndoLatest(null, replyLang);
          break;
        }

        case 'credit_query': {
          const debtors = getTopDebtors(3);
          const spokenAnswer = debtors.length === 0
            ? formatReply(replyLang, 'creditEmpty')
            : formatReply(replyLang, 'creditTop', {
                list: debtors.map(d => `${d.name} ₹${d.pendingCredit}`).join(', ')
              });
          setFeedbackMessage(spokenAnswer);
          speak(spokenAnswer, replyLocale);
          setActiveTab('udhaar');
          break;
        }

        case 'stock_query': {
          const lowStock = getLowStockItems();
          const spokenAnswer = lowStock.length === 0
            ? formatReply(replyLang, 'lowStockOk')
            : formatReply(replyLang, 'lowStockList', {
                list: lowStock.map(p => `${p.name} ${p.stock} ${p.unit}`).join(', ')
              });
          setFeedbackMessage(spokenAnswer);
          speak(spokenAnswer, replyLocale);
          setActiveTab('stock');
          break;
        }

        case 'report_query': {
          const rep = getReports('today');
          const topItem = rep.topSelling && rep.topSelling.length > 0 ? rep.topSelling[0] : null;
          const spokenAnswer = topItem
            ? formatReply(replyLang, 'reportTop', {
                item: topItem.name,
                qty: topItem.qty,
                unit: topItem.unit,
                sales: rep.totalSales
              })
            : formatReply(replyLang, 'reportSummary', {
                sales: rep.totalSales,
                profit: rep.estimatedProfit
              });
          setFeedbackMessage(spokenAnswer);
          speak(spokenAnswer, replyLocale);
          setActiveTab('reports');
          break;
        }

        case 'payment_received': {
          try {
            const res = applyPayment({
              customerName: parsed.customer,
              amount: parsed.paid || parsed.total
            });
            refreshData();
            const doneMsg = formatReply(replyLang, 'paymentSaved', {
              amount: res.payment.amount,
              customer: res.customer.name,
              balance: res.newBalance
            });
            setFeedbackMessage(doneMsg);
            speak(doneMsg, replyLocale);
            setActiveTab('udhaar');
          } catch (e) {
            setFeedbackMessage(e.message);
          }
          break;
        }

        case 'expense': {
          try {
            const amt = parsed.total || parsed.paid;
            applyExpense({
              category: 'General',
              description: fullInput,
              amount: amt
            });
            refreshData();
            const msg = formatReply(replyLang, 'expenseSaved', { amount: amt });
            setFeedbackMessage(msg);
            speak(msg, replyLocale);
          } catch (e) {
            setFeedbackMessage(e.message);
          }
          break;
        }

        case 'sale':
        default: {
          setPendingConfirmation({ ...parsed, _replyLang: replyLang });
          break;
        }
      }
    } catch (err) {
      console.error('Processing error:', err);
      setFeedbackMessage('Could not process speech. Please repeat or use the text box.');
    } finally {
      setIsProcessing(false);
    }
  };

  processInputRef.current = handleProcessInput;

  const handleConfirmSale = (confirmedData) => {
    try {
      const replyLang = currentLang === 'auto'
        ? (confirmedData._replyLang || lastDetectedLang)
        : currentLang;
      const replyLocale = getSpeechLocale(replyLang, lastLocale);

      const result = applySale({
        customerName: confirmedData.customer,
        items: confirmedData.items,
        total: confirmedData.total,
        paid: confirmedData.paid,
        notes: `LanAI Sale: ${confirmedData.items.map(i => `${i.qty} ${i.unit} ${i.name}`).join(', ')}`
      });

      refreshData();
      setPendingConfirmation(null);

      const custName = result.customer ? result.customer.name : 'Customer';
      const pendingBal = result.customer ? result.customer.pendingCredit : confirmedData.pending;

      const completionMessage = formatReply(replyLang, 'saleSaved', {
        customer: custName,
        pending: pendingBal
      });

      setFeedbackMessage(completionMessage);
      speak(completionMessage, replyLocale);
    } catch (err) {
      setFeedbackMessage(err.message);
    }
  };

  const handleUndoLatest = (txId = null, explicitLang = null) => {
    try {
      const replyLang = explicitLang || effectiveReplyLang;
      const replyLocale = getSpeechLocale(replyLang, lastLocale);

      const allSales = getSales();
      const allPayments = getPayments();
      const allExpenses = getExpenses();

      const combined = [
        ...allSales.filter(s => s.status !== 'reversed'),
        ...allPayments.filter(p => p.status !== 'reversed'),
        ...allExpenses.filter(e => e.status !== 'reversed')
      ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      const targetId = txId || (combined.length > 0 ? combined[0].id : null);
      if (!targetId) {
        const msg = formatReply(replyLang, 'undoEmpty');
        setFeedbackMessage(msg);
        speak(msg, replyLocale);
        return;
      }

      undoTransaction(targetId);
      refreshData();
      const undoMsg = formatReply(replyLang, 'undoDone');
      setFeedbackMessage(undoMsg);
      speak(undoMsg, replyLocale);
      setActiveTab('history');
    } catch (err) {
      setFeedbackMessage(err.message);
    }
  };

  const handleRecordDirectPayment = (customerName, amount) => {
    try {
      const res = applyPayment({ customerName, amount });
      refreshData();
      const msg = formatReply(effectiveReplyLang, 'paymentSaved', {
        amount,
        customer: res.customer.name,
        balance: res.newBalance
      });
      setFeedbackMessage(msg);
      speak(msg, speechLocale);
    } catch (err) {
      setFeedbackMessage(err.message);
    }
  };

  const handleAddProduct = (prod) => {
    dbAddProduct(prod);
    refreshData();
    const msg = formatReply(effectiveReplyLang, 'productAdded', { name: prod.name });
    setFeedbackMessage(msg);
    speak(msg, speechLocale);
  };

  const handleUpdateProduct = (id, updates) => {
    dbUpdateProduct(id, updates);
    refreshData();
  };

  const handleAddExpense = (exp) => {
    applyExpense(exp);
    refreshData();
    const msg = formatReply(effectiveReplyLang, 'expenseSaved', { amount: exp.amount });
    setFeedbackMessage(msg);
    speak(msg, speechLocale);
  };

  const handleAddSupplier = (sup) => {
    dbAddSupplier(sup);
    refreshData();
    const msg = formatReply(effectiveReplyLang, 'supplierAdded', { name: sup.name });
    setFeedbackMessage(msg);
    speak(msg, speechLocale);
  };

  const todaySales = getTodaySales();
  const totalPendingCredit = getTotalPendingCredit();
  const lowStockCount = getLowStockItems().length;
  const todayProfit = getReports('today').estimatedProfit;

  const confirmLang = pendingConfirmation
    ? (currentLang === 'auto' ? (pendingConfirmation._replyLang || lastDetectedLang) : currentLang)
    : effectiveReplyLang;

  return (
    <div className="app-container">
      <Header
        currentLang={currentLang}
        currentTheme={currentTheme}
        onOpenLanguagePicker={() => setIsLangPickerOpen(true)}
        onCycleTheme={handleCycleTheme}
        onResetDemoData={handleResetDemoData}
        storageWarning={dbStatus.storageErrorMessage}
        isMicSupported={isSpeechSupported()}
      />

      {activeTab === 'home' && (
        <HomeScreen
          currentLang={currentLang}
          voiceMode={voiceMode}
          onChangeVoiceMode={setVoiceMode}
          translateTargetLang={translateTargetLang}
          onChangeTranslateTarget={setTranslateTargetLang}
          onSwapTranslateLangs={() => {
            const nextFrom = translateTargetLang;
            const nextTo = currentLang === 'auto' ? 'en' : currentLang;
            handleLanguageChange(nextFrom);
            setTranslateTargetLang(nextTo);
          }}
          translationResult={translationResult}
          onReplayTranslation={() => {
            if (translationResult) {
              speak(translationResult.translatedText, getSpeechLocale(translationResult.targetLang, 'en-IN'));
            }
          }}
          isListening={isListening}
          transcript={liveTranscript}
          onStartVoice={startVoiceInput}
          onStopVoice={stopVoiceInput}
          onSubmitText={handleProcessInput}
          todaySales={todaySales}
          pendingCredit={totalPendingCredit}
          lowStockCount={lowStockCount}
          todayProfit={todayProfit}
          recentSales={sales}
          onNavigateTab={setActiveTab}
          onOpenLanguagePicker={() => setIsLangPickerOpen(true)}
          onOpenQuickBill={() => setIsQuickBillOpen(true)}
          onUndoLatest={handleUndoLatest}
          followUpPrompt={followUpPrompt}
          feedbackMessage={feedbackMessage}
          isProcessing={isProcessing}
        />
      )}

      {activeTab === 'udhaar' && (
        <UdhaarScreen
          customers={customers}
          currentLang={currentLang}
          onRecordPayment={handleRecordDirectPayment}
          totalPendingCredit={totalPendingCredit}
        />
      )}

      {activeTab === 'stock' && (
        <InventoryScreen
          products={products}
          currentLang={currentLang}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
        />
      )}

      {activeTab === 'reports' && (
        <ReportsScreen currentLang={currentLang} />
      )}

      {activeTab === 'history' && (
        <HistoryScreen
          sales={sales}
          payments={payments}
          expenses={expenses}
          currentLang={currentLang}
          onUndo={handleUndoLatest}
        />
      )}

      {activeTab === 'suppliers' && (
        <SuppliersScreen
          suppliers={suppliers}
          expenses={expenses}
          currentLang={currentLang}
          onAddExpense={handleAddExpense}
          onAddSupplier={handleAddSupplier}
        />
      )}

      {pendingConfirmation && (
        <ConfirmationCard
          parsed={pendingConfirmation}
          currentLang={confirmLang}
          speechLocale={getSpeechLocale(confirmLang, lastLocale)}
          knownCustomers={customers}
          onConfirm={handleConfirmSale}
          onCancel={() => setPendingConfirmation(null)}
        />
      )}

      {isLangPickerOpen && (
        <LanguagePickerModal
          currentLang={currentLang}
          onSelect={handleLanguageChange}
          onClose={() => setIsLangPickerOpen(false)}
        />
      )}

      {isQuickBillOpen && (
        <QuickBillModal
          products={products}
          customers={customers}
          currentLang={currentLang}
          onSaveSale={handleConfirmSale}
          onClose={() => setIsQuickBillOpen(false)}
        />
      )}

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentLang={currentLang}
      />
    </div>
  );
}
