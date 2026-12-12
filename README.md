<p align="center">
  <img src="public/lanai-logo.png" alt="LanAI Logo" width="160" />
</p>

# LanAI – Speak. Manage. Grow.

**Pan-India Voice-First Shop Manager & Live Voice Translator**

🔗 **Live App:** [https://voice-ai-sigma-seven.vercel.app/](https://voice-ai-sigma-seven.vercel.app/)  
📦 **Repository:** [https://github.com/mouni-16102006/VOICE_AI](https://github.com/mouni-16102006/VOICE_AI)

---

## 🌟 Overview

**LanAI** is a mobile-first, offline-capable voice assistant and retail cockpit built for Indian kirana shops and everyday multilingual conversations. Speak naturally in any of **India's 22 Scheduled Languages + English** to translate speech-to-speech or record sales, Udhaar (credit ledger), inventory, expenses, and business reports—with **zero backend** and **no API keys required**.

---

## ✨ Key Features

### 1. 🗣️ Voice Translate Mode (Speech-to-Speech)
- Speak in any **From** language and receive live transcripts, native-script translations, and spoken voice output in your **To** language.
- One-tap language swap (`⇄`) and audio replay (`🔊 Speak`).
- Works **100% offline** via built-in multilingual phrasebook & glossary (`src/lib/translator.js`), with optional **Gemini 2.5 Flash** upgrade when `VITE_LLM_API_KEY` is configured.

### 2. 🏪 Voice-First Shop Manager Mode
- **Smart Voice & Text Parsing (`src/lib/parser.js`)**: Deterministic rule-based NLP engine supporting native Indian Unicode scripts, Tanglish/Hinglish phonetic words, number words, Levenshtein fuzzy matching (`<= 2`), and automatic single follow-up prompts when details (like paid amount) are missing.
- **Spoken Confirmation Card**: Reads the parsed bill aloud and accepts spoken confirmation (`"aamaa"`, `"haan"`, `"yes"`, `"seri"`, `"ஆமா"`, `"हाँ"`) or rejection (`"illa"`, `"nahi"`, `"no"`, `"cancel"`).
- **Replies in Selected Language**: Both on-screen messages and `speechSynthesis` audio respond in your chosen language (`src/lib/i18n.js`).

### 3. 🌐 All 22 Scheduled Indian Languages + English + Auto-Detect
Supports **Assamese (`as`)**, **Bengali (`bn`)**, **Bodo (`brx`)**, **Dogri (`doi`)**, **Gujarati (`gu`)**, **Hindi (`hi`)**, **Kannada (`kn`)**, **Kashmiri (`ks`)**, **Konkani (`kok`)**, **Maithili (`mai`)**, **Malayalam (`ml`)**, **Manipuri (`mni`)**, **Marathi (`mr`)**, **Nepali (`ne`)**, **Odia (`or`)**, **Punjabi (`pa`)**, **Sanskrit (`sa`)**, **Santali (`sat`)**, **Sindhi (`sd`)**, **Tamil (`ta`)**, **Telugu (`te`)**, **Urdu (`ur`)**, **English (`en`)**, and **Auto-Detect**.

### 4. 📒 Retail Cockpit & Kirana Tools
- **Quick Bill POS Modal**: Tap products (`+`/`−`), select customers, and split cash/Udhaar without typing.
- **Udhaar Credit Ledger**: Customers sorted highest pending balance first, with 1-tap payment recording and copyable payment reminders (`📲 Remind`).
- **Inventory & Restock Alerts**: Real-time stock tracking, low-stock filter, and `+10 Restock` quick buttons.
- **Reports & CSV Export**: Daily/weekly/monthly sales, collections, credit given, expenses, estimated profit, pure CSS bar charts, reorder estimates, and offline CSV download.
- **Suppliers, Expenses & 1-Click Undo**: Full transaction audit log with 10-second duplicate protection and 1-click balance/stock restoration.

### 5. 🎨 Cherry Red & Cream White UI + Theme Switcher
- Default **Cherry Red & Cream White** theme with high-contrast accessibility (`18px+` base font, `56px+` touch targets) and header switcher for **Indigo**, **Midnight Dark**, and **Emerald** themes.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18 (`18.3.1`), Vite (`5.4.11`), Plain JavaScript |
| **Styling** | Plain CSS (`src/styles.css`) — pure CSS bar charts & animations |
| **Voice I/O** | Browser Web Speech API (`SpeechRecognition` + `speechSynthesis`) |
| **NLP & Translation** | Offline rule-based parser & phrasebook + optional Gemini 2.5 Flash |
| **Storage** | Browser `localStorage` (`src/lib/db.js`) with in-memory fallback |
| **Testing** | Vitest (`1.6.0`) — 20 automated parser & ledger tests |
| **Hosting** | Vercel (`vercel.json`) |

---

## 📁 Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── BottomNav.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── LanguagePickerModal.jsx
│   │   ├── QuickBillModal.jsx
│   │   ├── ConfirmationCard.jsx
│   │   ├── UdhaarScreen.jsx
│   │   ├── InventoryScreen.jsx
│   │   ├── ReportsScreen.jsx
│   │   ├── HistoryScreen.jsx
│   │   ├── SuppliersScreen.jsx
│   │   └── ErrorBoundary.jsx
│   └── lib/
│       ├── db.js
│       ├── ledger.js
│       ├── parser.js
│       ├── translator.js
│       ├── speech.js
│       ├── i18n.js
│       └── sampleData.js
└── tests/
    ├── parser.test.js
    └── ledger.test.js
```

---

## 🧪 Try These Commands on the Live App

1. **Credit Sale (Tanglish / Tamil):**  
   `Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar`
2. **Payment Received (Hinglish / Hindi):**  
   `Lakshmi ne 200 rupaye diye`
3. **Credit Query:**  
   `Yaaru innum kadan kudukkala?`
4. **Top-Selling Report Query:**  
   `Which item sold the most this week?`
5. **Follow-Up Prompt Test:**  
   `Sharma ji ko 1 kg chawal 80 rupees`
6. **Undo Last Transaction:**  
   `last entry delete`

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run unit tests (20 tests)
npm test

# 3. Build for production
npm run build

# 4. Start local dev server
npm run dev
```

Open **http://localhost:3000/** in **Google Chrome** or **Microsoft Edge** for Web Speech API support.

### Optional Gemini Upgrade
LanAI works out of the box with **no `.env` file and no API key**. To optionally enable Gemini 2.5 Flash neural voice translation/parsing, set `VITE_LLM_API_KEY` in `.env` locally or in **Vercel → Project Settings → Environment Variables**.
