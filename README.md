# LanAI – Speak. Manage. Grow.

**Pan-India Voice-First Shop Manager & Live Voice Translator**

LanAI is an offline-first voice assistant and retail cockpit built with **React 18, Vite, plain JavaScript, and plain CSS**. Speak naturally in any of **India's 22 Scheduled Languages + English** to manage shop sales, Udhaar (credit ledger), inventory, reports, and live cross-language voice translation—with **zero backend** and **no API keys required**.

---

## ✨ Features

- **🎙️ Voice Translate Mode (Gemini-Style Speech-to-Speech)**
  - Speak in any **From** language and get instant live transcripts, translated output, and spoken audio readout in your **To** language across all 22 Scheduled Indian Languages + English.
  - Works **100% offline** via built-in phrasebook & glossary ([`src/lib/translator.js`](src/lib/translator.js)), and seamlessly upgrades to **Gemini 2.5 Flash** when `VITE_LLM_API_KEY` is configured.
- **🏪 Shop Manager Mode**
  - Hands-free voice & text commands for credit sales, payments received, Udhaar credit queries, top-selling reports, low-stock checks, and 1-click Undo.
  - Deterministic rule-based NLP engine ([`src/lib/parser.js`](src/lib/parser.js)) supporting native Indian scripts, Tanglish/Hinglish phonetic words, Levenshtein fuzzy matching (`<= 2`), and follow-up questions for missing fields.
- **🌐 All 22 Scheduled Indian Languages + English + Auto-Detect**
  - Searchable native-script language picker (`தமிழ்`, `हिन्दी`, `తెలుగు`, `ಕನ್ನಡ`, `മലയാളം`, `বাংলা`, `मराठी`, `ગુજરાતી`, `ਪੰਜਾਬੀ`, `ଓଡ଼ିଆ`, `অসমীয়া`, `اردو`, `संस्कृतम्`, `नेपाली`, `कॉशुर/کٲشُر`, `सिन्धी/سنڌي`, `कोंकणी`, `मैथिली`, `डोगरी`, `ꯃꯩꯇꯩꯂꯣꯟ`, `बड़ो`, `ᱥᱟᱱᱛᱟᱲᱤ`).
  - Both on-screen replies and `speechSynthesis` audio respond in the selected language.
- **🎨 Cherry Red & Cream White Theme (+ Theme Switcher)**
  - High-contrast Cherry Red & Cream White default UI with switchable **Indigo**, **Midnight Dark**, and **Emerald** themes.
- **📒 Kirana Cockpit Tools**
  - **Quick Bill POS Modal**: Tap products (`+`/`−`), split cash/Udhaar, and save.
  - **Udhaar Credit Ledger**: Customers sorted highest balance first, payment recording, and 1-tap copyable payment reminders.
  - **Inventory & Restock**: Low-stock filter and `+10 Restock` quick buttons.
  - **Reports & CSV Export**: Daily/weekly/monthly profit estimates, pure CSS bar charts, reorder estimates, and offline CSV download.
  - **Safety & Reliability**: Safe `localStorage` wrapper with in-memory fallback, 10-second duplicate prevention, and React `ErrorBoundary`.

---

## 🚀 Local Setup

```bash
npm install
npm test
npm run build
npm run dev
```

Open **http://localhost:3000/** in **Google Chrome** or **Microsoft Edge** for Web Speech API support (the smart command bar and Quick Bill POS work on every browser).

---

## ☁️ Deploy on Vercel

1. Push this repository to GitHub or run `npx vercel --prod`.
2. Vercel detects Vite automatically via `vercel.json` (`npm run build` → `dist`).
3. *(Optional)* Add `VITE_LLM_API_KEY` in **Vercel → Project Settings → Environment Variables** to enable Gemini 2.5 Flash neural voice translation on HTTPS. Without a key, LanAI runs 100% offline.
