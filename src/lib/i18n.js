// Multilingual dictionary and i18n helper for LanAI
// Supports ALL 22 Scheduled Indian Languages + English + Auto-detect

export const LANGUAGES = [
  { code: 'auto', label: 'Auto-detect', englishName: 'Auto-detect', speechLocale: 'en-IN', native: 'Auto (All India)', region: 'Pan-India', sampleCommand: 'Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar' },
  { code: 'en', label: 'English', englishName: 'English (India)', speechLocale: 'en-IN', native: 'English', region: 'Pan-India', sampleCommand: 'Ramesh 2 kg rice 300 rupees 100 paid' },
  { code: 'hi', label: 'हिन्दी', englishName: 'Hindi', speechLocale: 'hi-IN', native: 'हिन्दी', region: 'North & Central', sampleCommand: 'Sharma ji ko 1 kg chawal 80 rupees' },
  { code: 'ta', label: 'தமிழ்', englishName: 'Tamil', speechLocale: 'ta-IN', native: 'தமிழ்', region: 'Tamil Nadu', sampleCommand: 'Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar' },
  { code: 'te', label: 'తెలుగు', englishName: 'Telugu', speechLocale: 'te-IN', native: 'తెలుగు', region: 'AP & Telangana', sampleCommand: 'Ramesh ki 2 kg biyyam 300 rupees 100 icharu' },
  { code: 'kn', label: 'ಕನ್ನಡ', englishName: 'Kannada', speechLocale: 'kn-IN', native: 'ಕನ್ನಡ', region: 'Karnataka', sampleCommand: 'Ramesh ge 2 kg akki 300 rupees 100 kottaru' },
  { code: 'ml', label: 'മലയാളം', englishName: 'Malayalam', speechLocale: 'ml-IN', native: 'മലയാളം', region: 'Kerala', sampleCommand: 'Ramesh nu 2 kg ari 300 rupees 100 thannu' },
  { code: 'bn', label: 'বাংলা', englishName: 'Bengali', speechLocale: 'bn-IN', native: 'বাংলা', region: 'West Bengal', sampleCommand: 'Ramesh ke 2 kg chaal 300 taka 100 dilo' },
  { code: 'mr', label: 'मराठी', englishName: 'Marathi', speechLocale: 'mr-IN', native: 'मराठी', region: 'Maharashtra', sampleCommand: 'Ramesh la 2 kg tandul 300 rupees 100 dile' },
  { code: 'gu', label: 'ગુજરાતી', englishName: 'Gujarati', speechLocale: 'gu-IN', native: 'ગુજરાતી', region: 'Gujarat', sampleCommand: 'Ramesh ne 2 kg chokha 300 rupees 100 aapya' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', speechLocale: 'pa-IN', native: 'ਪੰਜਾਬੀ', region: 'Punjab', sampleCommand: 'Ramesh nu 2 kg chawal 300 rupees 100 ditte' },
  { code: 'or', label: 'ଓଡ଼ିଆ', englishName: 'Odia', speechLocale: 'or-IN', native: 'ଓଡ଼ିଆ', region: 'Odisha', sampleCommand: 'Ramesh ku 2 kg chaula 300 tanka 100 dele' },
  { code: 'as', label: 'অসমীয়া', englishName: 'Assamese', speechLocale: 'as-IN', native: 'অসমীয়া', region: 'Assam', sampleCommand: 'Ramesh k 2 kg saul 300 toka 100 dile' },
  { code: 'ur', label: 'اردو', englishName: 'Urdu', speechLocale: 'ur-IN', native: 'اردو', region: 'Pan-India', sampleCommand: 'Ramesh ko 2 kg chawal 300 rupaye 100 diye' },
  { code: 'sa', label: 'संस्कृतम्', englishName: 'Sanskrit', speechLocale: 'sa-IN', native: 'संस्कृतम्', region: 'Classical India', sampleCommand: 'Ramesh 2 kg rice 300 rupees 100 paid' },
  { code: 'ne', label: 'नेपाली', englishName: 'Nepali', speechLocale: 'ne-IN', native: 'नेपाली', region: 'Sikkim & Darjeeling', sampleCommand: 'Ramesh lai 2 kg chamal 300 rupaiya 100 diyo' },
  { code: 'ks', label: 'कॉशुर / کٲشُر', englishName: 'Kashmiri', speechLocale: 'ks-IN', native: 'कॉशुर / کٲشُر', region: 'Jammu & Kashmir', sampleCommand: 'Ramesh ko 2 kg chawal 300 rupees 100 paid' },
  { code: 'sd', label: 'सिन्धी / سنڌي', englishName: 'Sindhi', speechLocale: 'sd-IN', native: 'सिन्धी / سنڌي', region: 'Pan-India', sampleCommand: 'Ramesh ko 2 kg chawal 300 rupees 100 paid' },
  { code: 'kok', label: 'कोंकणी', englishName: 'Konkani', speechLocale: 'kok-IN', native: 'कोंकणी', region: 'Goa & Konkan', sampleCommand: 'Ramesh k 2 kg tandul 300 rupees 100 dile' },
  { code: 'mai', label: 'मैथिली', englishName: 'Maithili', speechLocale: 'mai-IN', native: 'मैथिली', region: 'Bihar & Jharkhand', sampleCommand: 'Ramesh ke 2 kg chawal 300 rupaiya 100 delak' },
  { code: 'doi', label: 'डोगरी', englishName: 'Dogri', speechLocale: 'doi-IN', native: 'डोगरी', region: 'Jammu', sampleCommand: 'Ramesh gi 2 kg chawal 300 rupaye 100 ditte' },
  { code: 'mni', label: 'ꯃꯩꯇꯩꯂꯣꯟ', englishName: 'Manipuri (Meitei)', speechLocale: 'mni-IN', native: 'ꯃꯩꯇꯩꯂꯣꯟ', region: 'Manipur', sampleCommand: 'Ramesh 2 kg rice 300 rupees 100 paid' },
  { code: 'brx', label: 'बड़ो', englishName: 'Bodo', speechLocale: 'brx-IN', native: 'बड़ो', region: 'Bodoland / Assam', sampleCommand: 'Ramesh 2 kg rice 300 rupees 100 paid' },
  { code: 'sat', label: 'ᱥᱟᱱᱛᱟᱲᱤ', englishName: 'Santali', speechLocale: 'sat-IN', native: 'ᱥᱟᱱᱛᱟᱲᱤ', region: 'Jharkhand & Odisha', sampleCommand: 'Ramesh 2 kg rice 300 rupees 100 paid' }
];

export const translations = {
  en: {
    appTitle: 'LanAI',
    tagline: 'Speak. Manage. Grow.',
    shopName: 'Sri Balaji Kirana & Provision Store',

    // Nav
    navHome: 'Home',
    navUdhaar: 'Udhaar',
    navStock: 'Stock',
    navReports: 'Reports',
    navHistory: 'History',
    navSuppliers: 'Suppliers',

    // Home KPIs & Hub
    kpiTodaySales: "Today's Sales",
    kpiPendingCredit: 'Pending Udhaar',
    kpiLowStock: 'Low Stock Items',
    kpiNetProfit: "Today's Profit (Est.)",
    itemsCount: 'items',
    quickActionsTitle: 'Quick Shop Actions',
    quickBillBtn: 'Quick Bill',
    suppliersExpensesBtn: 'Suppliers & Expenses',
    allLanguagesBtn: '22+ Indian Languages',
    trySayingTitle: 'Tap or Speak a Command',
    recentActivityTitle: 'Recent Transactions',

    // Voice & Mic
    tapToSpeak: 'Tap Mic & Speak in Any Indian Language',
    listening: 'Listening... Speak now',
    processing: 'Understanding command...',
    textFallbackPlaceholder: 'Type command (e.g. Ramesh ku 2 kg arisi, 300 rupees, 100 kuduthaar)...',
    micUnsupportedBanner: 'Voice recognition needs Chrome or Edge; please use the smart command box below.',
    micPermissionDenied: 'Microphone access was denied. Please allow microphone permissions or use the text box.',
    micNoSpeech: "I couldn't hear clearly, please say it again.",
    micErrorGeneral: 'Audio capture issue. Please try speaking again or use text box.',
    quickSend: 'Run',

    // Confirmation Card
    confirmTitle: 'Confirm Transaction',
    customerLabel: 'Customer',
    supplierLabel: 'Supplier',
    itemsLabel: 'Items',
    totalLabel: 'Total Amount',
    paidLabel: 'Paid Amount',
    pendingLabel: 'Pending Udhaar',
    confirmBtn: 'Confirm & Save (Yes / Aamaa / Haan)',
    editBtn: 'Edit / Cancel (No / Illa / Nahi)',
    spokenConfirmHint: 'Tip: Say "Aamaa", "Haan", "Yes", "Hau", or "Sari" to confirm!',
    highValueWarning: 'Warning: High value transaction (above ₹10,000). Please double check before confirming.',
    lowConfidenceWarning: 'Some details could not be parsed with high certainty. Please review carefully.',
    newCustomerPrompt: 'New customer "{name}". Save as new customer?',

    // Udhaar
    udhaarTitle: 'Udhaar (Credit Ledger)',
    udhaarSubtitle: 'Pending balances sorted by highest credit first',
    recordPaymentBtn: 'Record Payment',
    remindBtn: 'Remind',
    reminderCopied: 'Payment reminder copied for {name} (₹{amount})!',
    paymentModalTitle: 'Record Payment from',
    amountPlaceholder: 'Amount in ₹',
    paymentSuccess: 'Payment recorded successfully',
    totalCreditOutstanding: 'Total Outstanding Credit',
    noCreditFound: 'No pending credit records found.',

    // Stock
    stockTitle: 'Inventory Management',
    stockSubtitle: 'Track kirana staples and restock alerts',
    addProductBtn: '+ Add Product',
    filterAll: 'All Items',
    filterLowStock: 'Low Stock Only',
    quickRestockBtn: '+10 Restock',
    stockLevel: 'Current Stock',
    minLevel: 'Min Level',
    lowStockBadge: 'LOW STOCK',
    inStockBadge: 'In Stock',
    editStock: 'Edit Stock',
    saveProduct: 'Save Product',
    productName: 'Product Name',
    category: 'Category',
    price: 'Selling Price (₹)',
    costPrice: 'Cost Price (₹)',
    unit: 'Unit (kg, packet, litre, piece)',

    // Reports
    reportsTitle: 'Business Reports & Profit',
    tabToday: 'Today',
    tabWeek: 'This Week',
    tabMonth: 'This Month',
    repTotalSales: 'Total Sales',
    repCollected: 'Cash Collected',
    repCreditGiven: 'Credit Given (Udhaar)',
    repExpenses: 'Expenses',
    repEstimatedProfit: 'Estimated Net Profit',
    topSellingTitle: 'Top Selling Products',
    reorderTitle: 'Smart Reorder Suggestions',
    reorderEstimateBadge: 'ESTIMATE',
    suggestedReorder: 'Suggested Reorder',
    exportCsvBtn: 'Export CSV Report',

    // History & Undo
    historyTitle: 'Transaction History',
    historySubtitle: 'All sales, payments & expenses with 1-click Undo',
    undoBtn: 'Undo',
    reversedBadge: 'REVERSED',
    undoConfirmTitle: 'Undo Transaction?',
    undoConfirmBody: 'This will restore stock and reverse customer credit balances. Are you sure?',
    undoSuccess: 'Transaction successfully undone and balances restored.',

    // Suppliers & Expenses
    suppliersTitle: 'Suppliers & Daily Expenses',
    addExpenseBtn: '+ Add Expense',
    addSupplierBtn: '+ Add Supplier',
    expenseCategory: 'Expense Category (e.g. Tea, Rent, Light)',
    expenseAmount: 'Amount (₹)',

    // Language Picker Modal
    langPickerTitle: 'Choose Your Indian Language',
    langPickerSubtitle: 'All 22 Scheduled Indian Languages + English supported',
    langSearchPlaceholder: 'Search language (e.g. Tamil, Marathi, Telugu, বাংলা)...',

    // Common
    cancel: 'Cancel',
    save: 'Save',
    resetDemoData: 'Reset Demo Data',
    resetDone: 'Demo data reset successfully.'
  },

  ta: {
    appTitle: 'LanAI (லான்AI)',
    tagline: 'பேசுங்கள். நிர்வகியுங்கள். வளருங்கள்.',
    shopName: 'ஸ்ரீ பாலாஜி மளிகை கடை',
    navHome: 'முகப்பு',
    navUdhaar: 'கடன்',
    navStock: 'சரக்கு',
    navReports: 'அறிக்கை',
    navHistory: 'வரலாறு',
    navSuppliers: 'சப்ளையர் / செலவு',
    kpiTodaySales: 'இன்றைய விற்பனை',
    kpiPendingCredit: 'நிலுவை கடன்',
    kpiLowStock: 'குறைந்த சரக்கு',
    kpiNetProfit: 'இன்றைய லாபம் (மதிப்பீடு)',
    itemsCount: 'பொருட்கள்',
    quickBillBtn: 'விரைவு பில்',
    suppliersExpensesBtn: 'சப்ளையர் & செலவு',
    tapToSpeak: 'பேச தொடவும் (தமிழ், தங்கிலிஷ்)',
    listening: 'கேட்கிறது... இப்போது பேசுங்கள்',
    processing: 'குரலை சரிபார்க்கிறது...',
    textFallbackPlaceholder: 'தட்டச்சு செய்யவும் (எ.கா: ரமேஷ்க்கு 2 கிலோ அரிசி 300 ரூபாய்)...',
    micUnsupportedBanner: 'குரல் உள்ளீட்டிற்கு Chrome அல்லது Edge தேவை; கீழே உள்ள பெட்டியில் தட்டச்சு செய்யவும்.',
    quickSend: 'இயக்கு',
    confirmTitle: 'பரிவர்த்தனை உறுதிப்படுத்தல்',
    customerLabel: 'வாடிக்கையாளர்',
    itemsLabel: 'பொருட்கள்',
    totalLabel: 'மொத்த தொகை',
    paidLabel: 'கொடுத்த பணம்',
    pendingLabel: 'நிலுவை கடன்',
    confirmBtn: 'உறுதி செய் (ஆமா / சரி / Yes)',
    editBtn: 'திருத்து / ரத்து (இல்லை / No)',
    udhaarTitle: 'கடன் கணக்கு (உதார்)',
    stockTitle: 'சரக்கு இருப்பு',
    reportsTitle: 'வியாபார அறிக்கை',
    historyTitle: 'பரிவர்த்தனை வரலாறு',
    undoBtn: 'Undo (ரத்து)',
    langPickerTitle: 'உங்கள் இந்திய மொழியைத் தேர்ந்தெடுக்கவும்',
    cancel: 'ரத்து',
    save: 'சேமி'
  },

  hi: {
    appTitle: 'LanAI (लानAI)',
    tagline: 'बोलें. संभालें. बढ़ें.',
    shopName: 'श्री बालाजी किराना स्टोर',
    navHome: 'होम',
    navUdhaar: 'उधार',
    navStock: 'स्टॉक',
    navReports: 'रिपोर्ट्स',
    navHistory: 'इतिहास',
    navSuppliers: 'सप्लायर / खर्चे',
    kpiTodaySales: 'आज की बिक्री',
    kpiPendingCredit: 'बाकी उधार',
    kpiLowStock: 'कम स्टॉक',
    kpiNetProfit: 'आज का मुनाफा (अनुमान)',
    itemsCount: 'आइटम',
    quickBillBtn: 'क्विक बिल',
    suppliersExpensesBtn: 'सप्लायर और खर्चे',
    tapToSpeak: 'बोलने के लिए माइक दबाएं (हिन्दी / हिंग्लिश)',
    listening: 'सुन रहे हैं... अब बोलिए',
    processing: 'समझा जा रहा है...',
    textFallbackPlaceholder: 'यहाँ लिखें (उदा. शर्मा जी को 1 किलो चावल 80 रुपये)...',
    micUnsupportedBanner: 'आवाज़ के लिए Chrome या Edge ज़रूरी है; नीचे दिए बॉक्स में लिखें।',
    quickSend: 'दर्ज करें',
    confirmTitle: 'लेन-देन की पुष्टि करें',
    customerLabel: 'ग्राहक',
    itemsLabel: 'सामान',
    totalLabel: 'कुल रकम',
    paidLabel: 'दी गई रकम',
    pendingLabel: 'बाकी उधार',
    confirmBtn: 'पुष्टि करें (हाँ / Haan / Yes)',
    editBtn: 'बदलें / रद्द करें (नहीं / No)',
    udhaarTitle: 'उधार खाता',
    stockTitle: 'स्टॉक प्रबंधन',
    reportsTitle: 'व्यापार रिपोर्ट',
    historyTitle: 'लेन-देन इतिहास',
    undoBtn: 'Undo (रद्द)',
    langPickerTitle: 'अपनी भारतीय भाषा चुनें',
    cancel: 'रद्द करें',
    save: 'सेव करें'
  },

  te: {
    appTitle: 'LanAI (లాన్‌AI)',
    tagline: 'మాట్లాడండి. నిర్వహించండి. ఎదగండి.',
    navHome: 'హోమ్',
    navUdhaar: 'బాకీ (ఉధార్)',
    navStock: 'స్టాక్',
    navReports: 'రిపోర్టులు',
    navHistory: 'చరిత్ర',
    kpiTodaySales: 'నేటి అమ్మకాలు',
    kpiPendingCredit: 'బాకీ ఉన్న అప్పు',
    kpiLowStock: 'తక్కువ స్టాక్',
    tapToSpeak: 'మాట్లాడటానికి నొక్కండి (తెలుగు)',
    listening: 'వింటోంది... ఇప్పుడు మాట్లాడండి',
    confirmTitle: 'లావాదేవీని నిర్ధారించండి',
    confirmBtn: 'నిర్ధారించండి (అవును / Yes)',
    editBtn: 'మార్చండి / రద్దు (కాదు / No)',
    langPickerTitle: 'మీ భారతీయ భాషను ఎంచుకోండి'
  },

  kn: {
    appTitle: 'LanAI (ಲಾನ್‌AI)',
    tagline: 'ಮಾತನಾಡಿ. ನಿರ್ವಹಿಸಿ. ಬೆಳೆಯಿರಿ.',
    navHome: 'ಮುಖಪುಟ',
    navUdhaar: 'ಸಾಲ (ಉದಾರ್)',
    navStock: 'ದಾಸ್ತಾನು',
    navReports: 'ವರದಿಗಳು',
    navHistory: 'ಇತಿಹಾಸ',
    kpiTodaySales: 'ಇಂದಿನ ಮಾರಾಟ',
    kpiPendingCredit: 'ಬಾಕಿ ಸಾಲ',
    kpiLowStock: 'ಕಡಿಮೆ ದಾಸ್ತಾನು',
    tapToSpeak: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ (ಕನ್ನಡ)',
    listening: 'ಕೇಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ',
    confirmTitle: 'ವಹಿವಾಟು ದೃಢೀಕರಿಸಿ',
    confirmBtn: 'ದೃಢೀಕರಿಸಿ (ಹೌದು / Yes)',
    editBtn: 'ತಿದ್ದು / ರದ್ದು (ಇಲ್ಲ / No)',
    langPickerTitle: 'ನಿಮ್ಮ ಭಾರತೀಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ'
  },

  ml: {
    appTitle: 'LanAI (ലാൻAI)',
    tagline: 'സംസാരിക്കൂ. നിയന്ത്രിക്കൂ. വളരൂ.',
    navHome: 'ഹോം',
    navUdhaar: 'കടം (ഉധാർ)',
    navStock: 'സ്റ്റോക്ക്',
    navReports: 'റിപ്പോർട്ട്',
    navHistory: 'ചരിത്രം',
    kpiTodaySales: 'ഇന്നത്തെ വിൽപ്പന',
    kpiPendingCredit: 'ബാക്കി കടം',
    kpiLowStock: 'കുറഞ്ഞ സ്റ്റോക്ക്',
    tapToSpeak: 'സംസാരിക്കാൻ അമർത്തുക (മലയാളം)',
    listening: 'കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കൂ',
    confirmTitle: 'ഇടപാട് സ്ഥിരീകരിക്കുക',
    confirmBtn: 'സ്ഥിരീകരിക്കുക (അതെ / Yes)',
    editBtn: 'തിരുത്തുക / റദ്ദാക്കുക',
    langPickerTitle: 'നിങ്ങളുടെ ഇന്ത്യൻ ഭാഷ തിരഞ്ഞെടുക്കുക'
  },

  bn: {
    appTitle: 'LanAI (ল্যানAI)',
    tagline: 'বলুন. সামলান. এগিয়ে চলুন.',
    navHome: 'হোম',
    navUdhaar: 'বাকি খাতা',
    navStock: 'স্টক',
    navReports: 'রিপোর্ট',
    navHistory: 'ইতিহাস',
    kpiTodaySales: 'আজকের বিক্রি',
    kpiPendingCredit: 'বাকি টাকা',
    kpiLowStock: 'কম স্টক',
    tapToSpeak: 'বলতে মাইক চাপুন (বাংলা)',
    listening: 'শুনছি... এখন বলুন',
    confirmTitle: 'লেনদেন নিশ্চিত করুন',
    confirmBtn: 'নিশ্চিত করুন (হ্যাঁ / Yes)',
    editBtn: 'পরিবর্তন / বাতিল (না / No)',
    langPickerTitle: 'আপনার ভারতীয় ভাষা বেছে নিন'
  },

  mr: {
    appTitle: 'LanAI (लॅनAI)',
    tagline: 'बोला. सांभाळा. वाढा.',
    navHome: 'मुख्यपृष्ठ',
    navUdhaar: 'उधार खाते',
    navStock: 'साठा',
    navReports: 'अहवाल',
    navHistory: 'इतिहास',
    kpiTodaySales: 'आजची विक्री',
    kpiPendingCredit: 'बाकी उधार',
    kpiLowStock: 'कमी साठा',
    tapToSpeak: 'बोलण्यासाठी दाबा (मराठी)',
    listening: 'ऐकत आहे... आता बोला',
    confirmTitle: 'व्यवहार निश्चित करा',
    confirmBtn: 'निश्चित करा (होय / Yes)',
    editBtn: 'बदला / रद्द करा (नाही / No)',
    langPickerTitle: 'तुमची भारतीय भाषा निवडा'
  },

  gu: {
    appTitle: 'LanAI (લેનAI)',
    tagline: 'બોલો. સંભાળો. આગળ વધો.',
    navHome: 'હોમ',
    navUdhaar: 'ઉધાર ખાતું',
    navStock: 'સ્ટોક',
    navReports: 'રિપોર્ટ',
    navHistory: 'ઇતિહાસ',
    kpiTodaySales: 'આજનું વેચાણ',
    kpiPendingCredit: 'બાકી ઉધાર',
    kpiLowStock: 'ઓછો સ્ટોક',
    tapToSpeak: 'બોલવા માટે દબાવો (ગુજરાતી)',
    listening: 'સાંભળી રહ્યા છીએ... હવે બોલો',
    confirmTitle: 'વ્યવહારની પુષ્ટિ કરો',
    confirmBtn: 'પુષ્ટિ કરો (હા / Yes)',
    editBtn: 'ફેરફાર / રદ (ના / No)',
    langPickerTitle: 'તમારી ભારતીય ભાષા પસંદ કરો'
  },

  pa: {
    appTitle: 'LanAI (ਲੈਨAI)',
    tagline: 'ਬੋਲੋ. ਸੰਭਾਲੋ. ਵਧੋ.',
    navHome: 'ਹੋਮ',
    navUdhaar: 'ਉਧਾਰ ਖਾਤਾ',
    navStock: 'ਸਟਾਕ',
    navReports: 'ਰਿਪੋਰਟਾਂ',
    navHistory: 'ਇਤਿਹਾਸ',
    kpiTodaySales: 'ਅੱਜ ਦੀ ਵਿਕਰੀ',
    kpiPendingCredit: 'ਬਾਕੀ ਉਧਾਰ',
    kpiLowStock: 'ਘੱਟ ਸਟਾਕ',
    tapToSpeak: 'ਬੋਲਣ ਲਈ ਦਬਾਓ (ਪੰਜਾਬੀ)',
    listening: 'ਸੁਣ ਰਹੇ ਹਾਂ... ਹੁਣ ਬੋਲੋ',
    confirmTitle: 'ਲੈਣ-ਦੇਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    confirmBtn: 'ਪੁਸ਼ਟੀ ਕਰੋ (ਹਾਂ / Yes)',
    editBtn: 'ਬਦਲੋ / ਰੱਦ ਕਰੋ',
    langPickerTitle: 'ਆਪਣੀ ਭਾਰਤੀ ਭਾਸ਼ਾ ਚੁਣੋ'
  },

  or: {
    appTitle: 'LanAI (ଲ୍ୟାନ୍AI)',
    tagline: 'କୁହନ୍ତୁ. ପରିଚାଳନା କରନ୍ତୁ. ବଢ଼ନ୍ତୁ.',
    navHome: 'ହୋମ୍',
    navUdhaar: 'ବାକି ଖାତା',
    navStock: 'ଷ୍ଟକ୍',
    navReports: 'ରିପୋର୍ଟ୍',
    navHistory: 'ଇତିହାସ',
    kpiTodaySales: 'ଆଜିର ବିକ୍ରି',
    kpiPendingCredit: 'ବାକି ଅର୍ଥ',
    kpiLowStock: 'କମ୍ ଷ୍ଟକ୍',
    tapToSpeak: 'କହିବାକୁ ଦବାନ୍ତୁ (ଓଡ଼ିଆ)',
    langPickerTitle: 'ଆପଣଙ୍କ ଭାରତୀୟ ଭାଷା ବାଛନ୍ତୁ'
  },

  as: {
    appTitle: 'LanAI (লেনAI)',
    tagline: 'কওক. চম্ভালক. আগবাঢ়ক.',
    navHome: 'হোম',
    navUdhaar: 'বাকী খাতা',
    navStock: 'ষ্টক',
    navReports: 'প্ৰতিবেদন',
    navHistory: 'ইতিহাস',
    kpiTodaySales: 'আজিৰ বিক্ৰী',
    kpiPendingCredit: 'বাকী থকা ধন',
    kpiLowStock: 'কম ষ্টক',
    tapToSpeak: 'ক’বলৈ টিপক (অসমীয়া)',
    langPickerTitle: 'আপোনাৰ ভাৰতীয় ভাষা বাছনি কৰক'
  },

  ur: {
    appTitle: 'LanAI (لین AI)',
    tagline: 'بولیں۔ سنبھالیں۔ بڑھیں۔',
    navHome: 'ہوم',
    navUdhaar: 'ادھار کھاتہ',
    navStock: 'اسٹاک',
    navReports: 'رپورٹس',
    navHistory: 'تاریخ',
    kpiTodaySales: 'آج کی فروخت',
    kpiPendingCredit: 'باقی ادھار',
    kpiLowStock: 'کم اسٹاک',
    tapToSpeak: 'بولنے کے لیے دبائیں (اردو)',
    langPickerTitle: 'اپنی ہندوستانی زبان منتخب کریں'
  },

  sa: {
    appTitle: 'LanAI (लान्AI)',
    tagline: 'वदतु। रक्षतु। वर्धताम्।',
    navHome: 'गृहम्',
    navUdhaar: 'ऋणपत्रम्',
    navStock: 'सञ्चयः',
    navReports: 'विवरणम्',
    navHistory: 'इतिहासः',
    tapToSpeak: 'वक्तुं स्पृशतु (संस्कृतम्)'
  },

  ne: {
    appTitle: 'LanAI (ल्यानAI)',
    tagline: 'बोल्नुहोस्. सम्हाल्नुहोस्. बढ्नुहोस्.',
    navHome: 'होम',
    navUdhaar: 'उधारो',
    navStock: 'स्टक',
    navReports: 'रिपोर्ट',
    navHistory: 'इतिहास',
    kpiTodaySales: 'आजको बिक्री',
    kpiPendingCredit: 'बाँकी उधारो',
    tapToSpeak: 'बोल्न थिच्नुहोस् (नेपाली)'
  },

  ks: { appTitle: 'LanAI', navHome: 'ہوم / होम', tapToSpeak: 'Speak in Kashmiri (कॉशुर / کٲشُر)' },
  sd: { appTitle: 'LanAI', navHome: 'होम / گهر', tapToSpeak: 'Speak in Sindhi (सिन्धी / سنڌي)' },
  kok: { appTitle: 'LanAI', navHome: 'मुखेल', tapToSpeak: 'बोलपाक दाबचें (कोंकणी)' },
  mai: { appTitle: 'LanAI', navHome: 'होम', tapToSpeak: 'बोलबाक लेल दबाउ (मैथिली)' },
  doi: { appTitle: 'LanAI', navHome: 'होम', tapToSpeak: 'बोलने आस्तै दबाओ (डोगरी)' },
  mni: { appTitle: 'LanAI', navHome: 'ꯍꯣꯝ', tapToSpeak: 'ꯋꯥ ꯉꯥꯡꯅꯕ ꯅꯝꯃꯨ (ꯃꯩꯇꯩꯂꯣꯟ)' },
  brx: { appTitle: 'LanAI', navHome: 'हम', tapToSpeak: 'रायज्लायनो थु (बड़ो)' },
  sat: { appTitle: 'LanAI', navHome: 'ᱚᱲᱟᱜ', tapToSpeak: 'ᱨᱚᱲ ᱞᱟᱹᱜᱤᱫ ᱚᱛᱟᱭ ᱢᱮ (ᱥᱟᱱᱛᱟᱲᱤ)' }
};

// Always merge over English fallback so every UI key exists across all 24 options
export function getTranslation(lang = 'en') {
  const normalized = lang === 'auto' ? 'en' : (translations[lang] ? lang : 'en');
  if (normalized === 'en') return translations.en;
  return {
    ...translations.en,
    ...translations[normalized]
  };
}

export function getLanguageMeta(langCode = 'auto') {
  return LANGUAGES.find(l => l.code === langCode) || LANGUAGES[0];
}

// Spoken & displayed reply templates for all 22 Scheduled Indian Languages + English
export const REPLIES = {
  en: {
    saleSaved: "Done. {customer}'s pending credit is now ₹{pending}.",
    paymentSaved: "Done. Received ₹{amount}. {customer}'s pending credit is now ₹{balance}.",
    creditTop: 'Top pending credit: {list}',
    creditEmpty: 'No pending credit from customers.',
    lowStockList: 'Low stock items: {list}',
    lowStockOk: 'All staple items have sufficient stock.',
    reportTop: "Top selling item is {item}, {qty} {unit}. Today's total sales ₹{sales}.",
    reportSummary: "Today's total sales ₹{sales}, profit ₹{profit}.",
    undoDone: 'Done. Transaction reversed, stock and customer balances restored.',
    undoEmpty: 'No active transaction found to undo.',
    expenseSaved: 'Recorded expense of ₹{amount}.',
    productAdded: 'Product "{name}" added to inventory.',
    supplierAdded: 'Supplier "{name}" added.',
    demoReset: 'Demo data reset successfully.',
    langSwitched: 'Language switched to {name}.',
    followUpPaid: 'How much did {customer} pay? (Say full, credit, or amount)',
    followUpCustomer: 'Who is this sale for? Please say customer name.',
    followUpTotal: 'What is the total amount in rupees?',
    confirmPreview: '{customerPrefix}{itemsPrefix}total ₹{total}, paid ₹{paid}, pending ₹{pending}. Save this?'
  },
  ta: {
    saleSaved: 'முடிந்தது. {customer} நிலுவை கடன் இப்போது ₹{pending}.',
    paymentSaved: 'வரவு வைக்கப்பட்டது. ₹{amount} பெறப்பட்டது. {customer} நிலுவை கடன் இப்போது ₹{balance}.',
    creditTop: 'அதிக கடன் உள்ளவர்கள்: {list}',
    creditEmpty: 'வாடிக்கையாளர்களிடம் நிலுவை கடன் இல்லை.',
    lowStockList: 'குறைந்த சரக்கு பொருட்கள்: {list}',
    lowStockOk: 'அனைத்து பொருட்களும் போதுமான அளவில் உள்ளன.',
    reportTop: 'அதிகம் விற்பனையான பொருள் {item}, {qty} {unit}. இன்றைய விற்பனை ₹{sales}.',
    reportSummary: 'இன்றைய மொத்த விற்பனை ₹{sales}, லாபம் ₹{profit}.',
    undoDone: 'முடிந்தது. பரிவர்த்தனை ரத்து செய்யப்பட்டு இருப்பு மற்றும் கணக்கு மீட்டமைக்கப்பட்டது.',
    undoEmpty: 'ரத்து செய்ய பரிவர்த்தனை ஏதும் இல்லை.',
    expenseSaved: '₹{amount} செலவு பதிவு செய்யப்பட்டது.',
    productAdded: '"{name}" சரக்கு பட்டியலில் சேர்க்கப்பட்டது.',
    supplierAdded: 'சப்ளையர் "{name}" சேர்க்கப்பட்டார்.',
    demoReset: 'டெமோ தரவு வெற்றிகரமாக மீட்டமைக்கப்பட்டது.',
    langSwitched: 'மொழி {name} ஆக மாற்றப்பட்டது.',
    followUpPaid: '{customer} எவ்வளவு கொடுத்தார்? (முழுவதும் / கடன் / தொகை சொல்லவும்)',
    followUpCustomer: 'யாருக்கு இந்த பொருள்? வாடிக்கையாளர் பெயர் சொல்லவும்.',
    followUpTotal: 'மொத்த விலை எவ்வளவு ரூபாய்?',
    confirmPreview: '{customerPrefix}{itemsPrefix}மொத்தம் ₹{total}, கொடுத்தது ₹{paid}, கடன் ₹{pending}. சேமிக்கவா?'
  },
  hi: {
    saleSaved: 'हो गया। {customer} का बाकी उधार अब ₹{pending} है।',
    paymentSaved: 'भुगतान दर्ज हो गया। ₹{amount} मिले। {customer} का बाकी उधार अब ₹{balance} है।',
    creditTop: 'सबसे ज्यादा बाकी उधार: {list}',
    creditEmpty: 'किसी ग्राहक पर कोई उधार बाकी नहीं है।',
    lowStockList: 'कम स्टॉक वाले सामान: {list}',
    lowStockOk: 'सभी जरूरी सामान पर्याप्त मात्रा में हैं।',
    reportTop: 'सबसे ज्यादा बिकने वाला सामान {item}, {qty} {unit} है। आज की कुल बिक्री ₹{sales} है।',
    reportSummary: 'आज की कुल बिक्री ₹{sales}, अनुमानित मुनाफा ₹{profit} है।',
    undoDone: 'हो गया। पिछला लेन-देन रद्द कर दिया गया और स्टॉक व बैलेंस पहले जैसा हो गया।',
    undoEmpty: 'रद्द करने के लिए कोई लेन-देन नहीं मिला।',
    expenseSaved: '₹{amount} का खर्चा दर्ज किया गया।',
    productAdded: '"{name}" स्टॉक में जोड़ दिया गया।',
    supplierAdded: 'सप्लायर "{name}" को जोड़ा गया।',
    demoReset: 'डेमो डेटा रीसेट हो गया।',
    langSwitched: 'भाषा {name} चुनी गई।',
    followUpPaid: '{customer} ने कितना दिया? (पूरा दिया / उधार / रकम बताएं)',
    followUpCustomer: 'यह सामान किसके लिए है? ग्राहक का नाम बताएं।',
    followUpTotal: 'कुल कितने रुपये हुए?',
    confirmPreview: '{customerPrefix}{itemsPrefix}कुल ₹{total}, दिया ₹{paid}, उधार ₹{pending}। क्या इसे सेव करें?'
  },
  te: {
    saleSaved: 'పూర్తయింది. {customer} బాకీ ఇప్పుడు ₹{pending}.',
    paymentSaved: 'చెల్లింపు నమోదైంది. ₹{amount} అందింది. {customer} బాకీ ఇప్పుడు ₹{balance}.',
    creditTop: 'ఎక్కువ బాకీ ఉన్నవారు: {list}',
    creditEmpty: 'ఎవరికీ బాకీ లేదు.',
    lowStockList: 'తక్కువ స్టాక్ ఉన్నవి: {list}',
    lowStockOk: 'అన్ని సరుకులు తగినంత స్టాక్‌లో ఉన్నాయి.',
    reportTop: 'ఎక్కువగా అమ్ముడైనది {item}, {qty} {unit}. నేటి అమ్మకాలు ₹{sales}.',
    reportSummary: 'నేటి మొత్తం అమ్మకాలు ₹{sales}, లాభం ₹{profit}.',
    undoDone: 'పూర్తయింది. లావాదేవీ రద్దు చేయబడింది మరియు స్టాక్, ఖాతాలు పునరుద్ధరించబడ్డాయి.',
    undoEmpty: 'రద్దు చేయడానికి లావాదేవీ ఏదీ లేదు.',
    expenseSaved: '₹{amount} ఖర్చు నమోదైంది.',
    productAdded: '"{name}" స్టాక్‌లో చేర్చబడింది.',
    supplierAdded: 'సప్లయర్ "{name}" చేర్చబడింది.',
    demoReset: 'డెమో డేటా రీసెట్ చేయబడింది.',
    langSwitched: 'భాష {name} కు మార్చబడింది.',
    followUpPaid: '{customer} ఎంత చెల్లించారు? (పూర్తి / బాకీ / మొత్తం చెప్పండి)',
    followUpCustomer: 'ఈ సరుకు ఎవరికి? కస్టమర్ పేరు చెప్పండి.',
    followUpTotal: 'మొత్తం ఎన్ని రూపాయలు అయ్యాయి?',
    confirmPreview: '{customerPrefix}{itemsPrefix}మొత్తం ₹{total}, చెల్లించింది ₹{paid}, బాకీ ₹{pending}. సేవ్ చేయాలా?'
  },
  kn: {
    saleSaved: 'ಮುಗಿಯಿತು. {customer} ಅವರ ಬಾಕಿ ಸಾಲ ಈಗ ₹{pending}.',
    paymentSaved: 'ಪಾವತಿ ದಾಖಲಾಗಿದೆ. ₹{amount} ಸ್ವೀಕರಿಸಲಾಗಿದೆ. {customer} ಬಾಕಿ ಈಗ ₹{balance}.',
    creditTop: 'ಹೆಚ್ಚು ಬಾಕಿ ಇರುವವರು: {list}',
    creditEmpty: 'ಯಾವುದೇ ಬಾಕಿ ಸಾಲವಿಲ್ಲ.',
    lowStockList: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ವಸ್ತುಗಳು: {list}',
    lowStockOk: 'ಎಲ್ಲಾ ವಸ್ತುಗಳು ಸಾಕಷ್ಟು ದಾಸ್ತಾನಿನಲ್ಲಿವೆ.',
    reportTop: 'ಹೆಚ್ಚು ಮಾರಾಟವಾದ ವಸ್ತು {item}, {qty} {unit}. ಇಂದಿನ ಮಾರಾಟ ₹{sales}.',
    reportSummary: 'ಇಂದಿನ ಒಟ್ಟು ಮಾರಾಟ ₹{sales}, ಲಾಭ ₹{profit}.',
    undoDone: 'ಮುಗಿಯಿತು. ವಹಿವಾಟು ರದ್ದುಗೊಂಡಿದೆ ಮತ್ತು ದಾಸ್ತಾನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.',
    undoEmpty: 'ರದ್ದುಗೊಳಿಸಲು ಯಾವುದೇ ವಹಿವಾಟು ಕಂಡುಬಂದಿಲ್ಲ.',
    expenseSaved: '₹{amount} ಖರ್ಚು ದಾಖಲಾಗಿದೆ.',
    productAdded: '"{name}" ದಾಸ್ತಾನಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
    supplierAdded: 'ಪೂರೈಕೆದಾರ "{name}" ಸೇರಿಸಲಾಗಿದೆ.',
    demoReset: 'ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಲಾಗಿದೆ.',
    langSwitched: 'ಭಾಷೆಯನ್ನು {name} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.',
    followUpPaid: '{customer} ಎಷ್ಟು ಹಣ ಕೊಟ್ಟರು? (ಪೂರ್ತಿ / ಸಾಲ / ಮೊತ್ತ ಹೇಳಿ)',
    followUpCustomer: 'ಈ ಸಾಮಾನು ಯಾರಿಗೆ? ಗ್ರಾಹಕರ ಹೆಸರು ಹೇಳಿ.',
    followUpTotal: 'ಒಟ್ಟು ಎಷ್ಟು ರೂಪಾಯಿ ಆಯಿತು?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ಒಟ್ಟು ₹{total}, ಕೊಟ್ಟಿದ್ದು ₹{paid}, ಬಾಕಿ ₹{pending}. ಉಳಿಸಲೇ?'
  },
  ml: {
    saleSaved: 'പൂർത്തിയായി. {customer} നൽകാനുള്ള ബാക്കി കടം ഇപ്പോൾ ₹{pending}.',
    paymentSaved: 'പേയ്‌മെന്റ് രേഖപ്പെടുത്തി. ₹{amount} ലഭിച്ചു. {customer} ബാക്കി ഇപ്പോൾ ₹{balance}.',
    creditTop: 'കൂടുതൽ കടമുള്ളവർ: {list}',
    creditEmpty: 'ബാക്കി കടമൊന്നുമില്ല.',
    lowStockList: 'സ്റ്റോക്ക് കുറഞ്ഞവ: {list}',
    lowStockOk: 'എല്ലാ സാധനങ്ങൾക്കും ആവശ്യത്തിന് സ്റ്റോക്കുണ്ട്.',
    reportTop: 'ഏറ്റവും കൂടുതൽ വിറ്റത് {item}, {qty} {unit}. ഇന്നത്തെ വിൽപ്പന ₹{sales}.',
    reportSummary: 'ഇന്നത്തെ ആകെ വിൽപ്പന ₹{sales}, ലാഭം ₹{profit}.',
    undoDone: 'പൂർത്തിയായി. ഇടപാട് റദ്ദാക്കി സ്റ്റോക്കും ബാലൻസും പുനഃസ്ഥാപിച്ചു.',
    undoEmpty: 'റദ്ദാക്കാൻ ഇടപാടുകളൊന്നുമില്ല.',
    expenseSaved: '₹{amount} ചെലവ് രേഖപ്പെടുത്തി.',
    productAdded: '"{name}" സ്റ്റോക്കിൽ ചേർത്തു.',
    supplierAdded: 'സപ്ലയർ "{name}" ചേർത്തു.',
    demoReset: 'ഡെമോ ഡാറ്റ റീസെറ്റ് ചെയ്തു.',
    langSwitched: 'ഭാഷ {name} ആക്കി മാറ്റി.',
    followUpPaid: '{customer} എത്ര രൂപ തന്നു? (മുഴുവൻ / കടം / തുക പറയുക)',
    followUpCustomer: 'ഇത് ആർക്കുള്ളതാണ്? ഉപഭോക്താവിന്റെ പേര് പറയുക.',
    followUpTotal: 'ആകെ എത്ര രൂപയായി?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ആകെ ₹{total}, നൽകിയത് ₹{paid}, ബാക്കി ₹{pending}. സേവ് ചെയ്യട്ടെ?'
  },
  bn: {
    saleSaved: 'হয়ে গেছে। {customer}-এর বাকি টাকা এখন ₹{pending}।',
    paymentSaved: 'টাকা জমা হয়েছে। ₹{amount} পাওয়া গেছে। {customer}-এর বাকি এখন ₹{balance}।',
    creditTop: 'সবচেয়ে বেশি বাকি আছে: {list}',
    creditEmpty: 'কারও কাছে টাকা বাকি নেই।',
    lowStockList: 'কম স্টক আছে: {list}',
    lowStockOk: 'সব জিনিসের পর্যাপ্ত স্টক আছে।',
    reportTop: 'সবচেয়ে বেশি বিক্রি হয়েছে {item}, {qty} {unit}। আজকের মোট বিক্রি ₹{sales}।',
    reportSummary: 'আজকের মোট বিক্রি ₹{sales}, লাভ ₹{profit}।',
    undoDone: 'হয়ে গেছে। লেনদেন বাতিল করে স্টক ও হিসাব ঠিক করা হয়েছে।',
    undoEmpty: 'বাতিল করার মতো কোনো লেনদেন নেই।',
    expenseSaved: '₹{amount} খরচ লেখা হয়েছে।',
    productAdded: '"{name}" স্টকে যোগ করা হয়েছে।',
    supplierAdded: 'সাপ্লায়ার "{name}" যোগ হয়েছে।',
    demoReset: 'ডেমো ডেটা রিসেট হয়েছে।',
    langSwitched: 'ভাষা {name} নির্বাচন করা হয়েছে।',
    followUpPaid: '{customer} কত টাকা দিয়েছেন? (পুরো / বাকি / পরিমাণ বলুন)',
    followUpCustomer: 'এটি কার জন্য? গ্রাহকের নাম বলুন।',
    followUpTotal: 'মোট কত টাকা হয়েছে?',
    confirmPreview: '{customerPrefix}{itemsPrefix}মোট ₹{total}, জমা ₹{paid}, বাকি ₹{pending}। সেভ করব?'
  },
  mr: {
    saleSaved: 'झाले. {customer} यांची बाकी उधार आता ₹{pending} आहे.',
    paymentSaved: 'पैसे जमा झाले. ₹{amount} मिळाले. {customer} यांची बाकी आता ₹{balance} आहे.',
    creditTop: 'सर्वात जास्त बाकी असलेले: {list}',
    creditEmpty: 'कोणाकडेही उधार बाकी नाही.',
    lowStockList: 'कमी साठा असलेले सामान: {list}',
    lowStockOk: 'सर्व सामान पुरेशा साठ्यात आहे.',
    reportTop: 'सर्वात जास्त विक्री झालेली वस्तू {item}, {qty} {unit} आहे. आजची विक्री ₹{sales}.',
    reportSummary: 'आजची एकूण विक्री ₹{sales}, नफा ₹{profit}.',
    undoDone: 'झाले. व्यवहार रद्द केला आणि साठा व खाते पूर्ववत केले.',
    undoEmpty: 'रद्द करण्यासाठी कोणताही व्यवहार नाही.',
    expenseSaved: '₹{amount} खर्च नोंदवला.',
    productAdded: '"{name}" साठ्यात जोडले.',
    supplierAdded: 'पुरवठादार "{name}" जोडले.',
    demoReset: 'डेमो डेटा रीसेट झाला.',
    langSwitched: 'भाषा {name} निवडली.',
    followUpPaid: '{customer} यांनी किती पैसे दिले? (पूर्ण / उधार / रक्कम सांगा)',
    followUpCustomer: 'हे सामान कोणासाठी आहे? ग्राहकाचे नाव सांगा.',
    followUpTotal: 'एकूण किती रुपये झाले?',
    confirmPreview: '{customerPrefix}{itemsPrefix}एकूण ₹{total}, दिले ₹{paid}, बाकी ₹{pending}. सेव्ह करायचे?'
  },
  gu: {
    saleSaved: 'થઈ ગયું. {customer} નું બાકી ઉધાર હવે ₹{pending} છે.',
    paymentSaved: 'ચુકવણી નોંધાઈ ગઈ. ₹{amount} મળ્યા. {customer} નું બાકી હવે ₹{balance} છે.',
    creditTop: 'સૌથી વધુ બાકી ઉધાર: {list}',
    creditEmpty: 'કોઈ ગ્રાહક પાસે ઉધાર બાકી નથી.',
    lowStockList: 'ઓછો સ્ટોક: {list}',
    lowStockOk: 'બધો માલ પૂરતા સ્ટોકમાં છે.',
    reportTop: 'સૌથી વધુ વેચાતી વસ્તુ {item}, {qty} {unit} છે. આજનું વેચાણ ₹{sales}.',
    reportSummary: 'આજનું કુલ વેચાણ ₹{sales}, નફો ₹{profit}.',
    undoDone: 'થઈ ગયું. વ્યવહાર રદ થયો અને સ્ટોક તથા ખાતું પુનઃસ્થાપિત થયું.',
    undoEmpty: 'રદ કરવા માટે કોઈ વ્યવહાર મળ્યો નથી.',
    expenseSaved: '₹{amount} ખર્ચ નોંધાયો.',
    productAdded: '"{name}" સ્ટોકમાં ઉમેરાયું.',
    supplierAdded: 'સપ્લાયર "{name}" ઉમેરાયા.',
    demoReset: 'ડેમો ડેટા રીસેટ થયો.',
    langSwitched: 'ભાષા {name} પસંદ થઈ.',
    followUpPaid: '{customer} એ કેટલા રૂપિયા આપ્યા? (પૂરા / ઉધાર / રકમ કહો)',
    followUpCustomer: 'આ કોના માટે છે? ગ્રાહકનું નામ કહો.',
    followUpTotal: 'કુલ કેટલા રૂપિયા થયા?',
    confirmPreview: '{customerPrefix}{itemsPrefix}કુલ ₹{total}, આપ્યા ₹{paid}, બાકી ₹{pending}. સેવ કરીએ?'
  },
  pa: {
    saleSaved: 'ਹੋ ਗਿਆ। {customer} ਦਾ ਬਾਕੀ ਉਧਾਰ ਹੁਣ ₹{pending} ਹੈ।',
    paymentSaved: 'ਭੁਗਤਾਨ ਦਰਜ ਹੋ ਗਿਆ। ₹{amount} ਮਿਲੇ। {customer} ਦਾ ਬਾਕੀ ਹੁਣ ₹{balance} ਹੈ।',
    creditTop: 'ਸਭ ਤੋਂ ਵੱਧ ਬਾਕੀ ਉਧਾਰ: {list}',
    creditEmpty: 'ਕਿਸੇ ਗਾਹਕ ਵੱਲ ਕੋਈ ਉਧਾਰ ਬਾਕੀ ਨਹੀਂ ਹੈ।',
    lowStockList: 'ਘੱਟ ਸਟਾਕ ਵਾਲਾ ਸਮਾਨ: {list}',
    lowStockOk: 'ਸਾਰਾ ਸਮਾਨ ਪੂਰੇ ਸਟਾਕ ਵਿੱਚ ਹੈ।',
    reportTop: 'ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਣ ਵਾਲੀ ਚੀਜ਼ {item}, {qty} {unit} ਹੈ। ਅੱਜ ਦੀ ਵਿਕਰੀ ₹{sales}।',
    reportSummary: 'ਅੱਜ ਦੀ ਕੁੱਲ ਵਿਕਰੀ ₹{sales}, ਮੁਨਾਫਾ ₹{profit}।',
    undoDone: 'ਹੋ ਗਿਆ। ਪਿਛਲਾ ਲੈਣ-ਦੇਣ ਰੱਦ ਕਰਕੇ ਸਟਾਕ ਤੇ ਬੈਲੇਂਸ ਠੀਕ ਕਰ ਦਿੱਤਾ ਹੈ।',
    undoEmpty: 'ਰੱਦ ਕਰਨ ਲਈ ਕੋਈ ਲੈਣ-ਦੇਣ ਨਹੀਂ ਮਿਲਿਆ।',
    expenseSaved: '₹{amount} ਦਾ ਖਰਚਾ ਦਰਜ ਹੋ ਗਿਆ।',
    productAdded: '"{name}" ਸਟਾਕ ਵਿੱਚ ਜੋੜਿਆ ਗਿਆ।',
    supplierAdded: 'ਸਪਲਾਇਰ "{name}" ਜੋੜਿਆ ਗਿਆ।',
    demoReset: 'ਡੈਮੋ ਡਾਟਾ ਰੀਸੈਟ ਹੋ ਗਿਆ।',
    langSwitched: 'ਭਾਸ਼ਾ {name} ਚੁਣੀ ਗਈ।',
    followUpPaid: '{customer} ਨੇ ਕਿੰਨੇ ਪੈਸੇ ਦਿੱਤੇ? (ਪੂਰੇ / ਉਧਾਰ / ਰਕਮ ਦੱਸੋ)',
    followUpCustomer: 'ਇਹ ਕਿਸ ਲਈ ਹੈ? ਗਾਹਕ ਦਾ ਨਾਮ ਦੱਸੋ।',
    followUpTotal: 'ਕੁੱਲ ਕਿੰਨੇ ਰੁਪਏ ਹੋਏ?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ਕੁੱਲ ₹{total}, ਦਿੱਤੇ ₹{paid}, ਬਾਕੀ ₹{pending}। ਸੇਵ ਕਰੀਏ?'
  },
  or: {
    saleSaved: 'ହୋଇଗଲା। {customer} ଙ୍କ ବାକି ଅର୍ଥ ଏବେ ₹{pending}।',
    paymentSaved: 'ଟଙ୍କା ଜମା ହେଲା। ₹{amount} ମିଳିଲା। {customer} ଙ୍କ ବାକି ଏବେ ₹{balance}।',
    creditTop: 'ସବୁଠାରୁ ଅଧିକ ବାକି: {list}',
    creditEmpty: 'କାହା ପାଖରେ ବାକି ନାହିଁ।',
    lowStockList: 'କମ୍ ଷ୍ଟକ୍ ଜିନିଷ: {list}',
    lowStockOk: 'ସବୁ ଜିନିଷ ଯଥେଷ୍ଟ ଷ୍ଟକରେ ଅଛି।',
    reportTop: 'ସବୁଠାରୁ ଅଧିକ ବିକ୍ରି ହୋଇଥିବା ଜିନିଷ {item}, {qty} {unit}। ଆଜିର ବିକ୍ରି ₹{sales}।',
    reportSummary: 'ଆଜିର ମୋଟ ବିକ୍ରି ₹{sales}, ଲାଭ ₹{profit}।',
    undoDone: 'ହୋଇଗଲା। କାରବାର ବାତିଲ କରି ଷ୍ଟକ୍ ଓ ଖାତା ପୂର୍ବପରି କରାଗଲା।',
    undoEmpty: 'ବାତିଲ କରିବା ପାଇଁ କୌଣସି କାରବାର ନାହିଁ।',
    expenseSaved: '₹{amount} ଖର୍ଚ୍ଚ ଲେଖାଗଲା।',
    productAdded: '"{name}" ଷ୍ଟକରେ ଯୋଡ଼ାଗଲା।',
    supplierAdded: 'ସପ୍ଲାୟର୍ "{name}" ଯୋଡ଼ାଗଲା।',
    demoReset: 'ଡେମୋ ଡାଟା ରିସେଟ୍ ହେଲା।',
    langSwitched: 'ଭାଷା {name} ବଛାଗଲା।',
    followUpPaid: '{customer} କେତେ ଟଙ୍କା ଦେଲେ? (ପୂରା / ବାକି / ପରିମାଣ କୁହନ୍ତୁ)',
    followUpCustomer: 'ଏହା କାହା ପାଇଁ? ଗ୍ରାହକଙ୍କ ନାମ କୁହନ୍ତୁ।',
    followUpTotal: 'ମୋଟ କେତେ ଟଙ୍କା ହେଲା?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ମୋଟ ₹{total}, ଦେଇଛନ୍ତି ₹{paid}, ବାକି ₹{pending}। ସେଭ୍ କରିବି?'
  },
  as: {
    saleSaved: 'হৈ গ’ল। {customer}-ৰ বাকী ধন এতিয়া ₹{pending}।',
    paymentSaved: 'টকা জমা হ’ল। ₹{amount} পোৱা গ’ল। {customer}-ৰ বাকী এতিয়া ₹{balance}।',
    creditTop: 'সৰ্বাধিক বাকী থকা গ্ৰাহক: {list}',
    creditEmpty: 'কাৰো ওচৰত বাকী নাই।',
    lowStockList: 'কম ষ্টক থকা বস্তু: {list}',
    lowStockOk: 'সকলো বস্তু পৰ্যাপ্ত ষ্টকত আছে।',
    reportTop: 'আটাইতকৈ বেছি বিক্ৰী হোৱা বস্তু {item}, {qty} {unit}। আজিৰ বিক্ৰী ₹{sales}।',
    reportSummary: 'আজিৰ মুঠ বিক্ৰী ₹{sales}, লাভ ₹{profit}।',
    undoDone: 'হৈ গ’ল। লেনদেন বাতিল কৰি ষ্টক আৰু হিচাপ ঘূৰাই অনা হ’ল।',
    undoEmpty: 'বাতিল কৰিবলৈ কোনো লেনদেন নাই।',
    expenseSaved: '₹{amount} খৰচ লিখা হ’ল।',
    productAdded: '"{name}" ষ্টকত যোগ কৰা হ’ল।',
    supplierAdded: 'যোগানকাৰী "{name}" যোগ কৰা হ’ল।',
    demoReset: 'ডেমো তথ্য ৰিছেট হ’ল।',
    langSwitched: 'ভাষা {name} বাছনি কৰা হ’ল।',
    followUpPaid: '{customer}-এ কিমান টকা দিলে? (সম্পূৰ্ণ / বাকী / পৰিমাণ কওক)',
    followUpCustomer: 'এইটো কাৰ বাবে? গ্ৰাহকৰ নাম কওক।',
    followUpTotal: 'মুঠ কিমান টকা হ’ল?',
    confirmPreview: '{customerPrefix}{itemsPrefix}মুঠ ₹{total}, দিলে ₹{paid}, বাকী ₹{pending}। চেভ কৰোঁ নেকি?'
  },
  ur: {
    saleSaved: 'ہو گیا۔ {customer} کا باقی ادھار اب ₹{pending} ہے۔',
    paymentSaved: 'ادائیگی درج ہو گئی۔ ₹{amount} وصول ہوئے۔ {customer} کا باقی ادھار اب ₹{balance} ہے۔',
    creditTop: 'سب سے زیادہ باقی ادھار: {list}',
    creditEmpty: 'کسی گاہک پر کوئی ادھار باقی نہیں ہے۔',
    lowStockList: 'کم اسٹاک والا سامان: {list}',
    lowStockOk: 'تمام ضروری سامان کافی مقدار میں موجود ہے۔',
    reportTop: 'سب سے زیادہ بکنے والا سامان {item}، {qty} {unit} ہے۔ آج کی کل فروخت ₹{sales} ہے۔',
    reportSummary: 'آج کی کل فروخت ₹{sales}، منافع ₹{profit} ہے۔',
    undoDone: 'ہو گیا۔ پچھلا لین دین منسوخ کر کے اسٹاک اور بیلنس بحال کر دیا گیا۔',
    undoEmpty: 'منسوخ کرنے کے لیے کوئی لین دین نہیں ملا۔',
    expenseSaved: '₹{amount} کا خرچ درج کیا گیا۔',
    productAdded: '"{name}" اسٹاک میں شامل کر دیا گیا۔',
    supplierAdded: 'سپلائر "{name}" شامل کر دیا گیا۔',
    demoReset: 'ڈیمو ڈیٹا ری سیٹ ہو گیا۔',
    langSwitched: 'زبان {name} منتخب کی گئی۔',
    followUpPaid: '{customer} نے کتنے روپے دیے؟ (پورا / ادھار / رقم بتائیں)',
    followUpCustomer: 'یہ سامان کس کے لیے ہے؟ گاہک کا نام بتائیں۔',
    followUpTotal: 'کل کتنے روپے ہوئے؟',
    confirmPreview: '{customerPrefix}{itemsPrefix}کل ₹{total}، ادا شدہ ₹{paid}، باقی ₹{pending}۔ محفوظ کریں؟'
  },
  sa: {
    saleSaved: 'सम्पन्नम्। {customer} महोदयस्य अवशिष्टं ऋणं अधुना ₹{pending}।',
    paymentSaved: 'धनं प्राप्तम् ₹{amount}। {customer} अवशिष्टं ऋणं ₹{balance}।',
    creditTop: 'अधिकतमं ऋणम्: {list}',
    creditEmpty: 'किमपि ऋणं नास्ति।',
    lowStockList: 'न्यूनसञ्चयः: {list}',
    lowStockOk: 'सर्वं वस्तु पर्याप्तं अस्ति।',
    undoDone: 'सम्पन्नम्। व्यवहारः निरस्तः, सञ्चयः च पुनः स्थापितः।',
    langSwitched: 'भाषा {name} चिता।',
    followUpPaid: '{customer} कियत् धनं दत्तवान्?',
    followUpCustomer: 'कस्मै एतत् वस्तु?',
    followUpTotal: 'संपूर्णं मूल्यं कियत्?',
    confirmPreview: '{customerPrefix}{itemsPrefix}कुलं ₹{total}, दत्तं ₹{paid}, शेषं ₹{pending}। रक्षामि?'
  },
  ne: {
    saleSaved: 'सम्पन्न भयो। {customer} को बाँकी उधारो अब ₹{pending} छ।',
    paymentSaved: 'भुक्तानी दर्ता भयो। ₹{amount} प्राप्त भयो। {customer} को बाँकी अब ₹{balance} छ।',
    creditTop: 'सबैभन्दा धेरै बाँकी: {list}',
    creditEmpty: 'कसैको उधारो बाँकी छैन।',
    lowStockList: 'कम स्टक सामानहरू: {list}',
    lowStockOk: 'सबै सामान पर्याप्त स्टकमा छन्।',
    reportTop: 'सबैभन्दा धेरै बिकेको {item}, {qty} {unit}। आजको बिक्री ₹{sales}।',
    reportSummary: 'आजको कुल बिक्री ₹{sales}, नाफा ₹{profit}।',
    undoDone: 'सम्पन्न भयो। कारोबार रद्द गरी स्टक र हिसाब पहिले जस्तै गरियो।',
    langSwitched: 'भाषा {name} छानियो।',
    followUpPaid: '{customer} ले कति तिर्नुभयो? (पूरा / उधारो / रकम भन्नुहोस्)',
    followUpCustomer: 'यो कसको लागि हो? ग्राहकको नाम भन्नुहोस्।',
    followUpTotal: 'जम्मा कति रुपैयाँ भयो?',
    confirmPreview: '{customerPrefix}{itemsPrefix}जम्मा ₹{total}, तिरेको ₹{paid}, बाँकी ₹{pending}। सेभ गरौं?'
  },
  ks: {
    saleSaved: 'مُکمل۔ {customer} سُند باقی اُدھار چُھ وۄنؠ ₹{pending}۔',
    paymentSaved: 'ادٲیگی دَرٕج گٔیہ۔ ₹{amount} مِلیو۔ {customer} سُند باقی ₹{balance}۔',
    langSwitched: 'زَبان چٔنؠ: {name}۔',
    followUpPaid: '{customer} ہَن کۭتیاہ پۄنسہٕ دِتؠ؟',
    confirmPreview: '{customerPrefix}{itemsPrefix}کُل ₹{total}، دِتؠ ₹{paid}، باقی ₹{pending}۔ محفوظ کَرو؟'
  },
  sd: {
    saleSaved: 'مڪمل ٿيو. {customer} جو باقي اُڌار هاڻي ₹{pending} آهي.',
    paymentSaved: 'ادائيگي درج ٿي. ₹{amount} مليا. {customer} جو باقي ₹{balance}.',
    langSwitched: 'ٻولي {name} چونڊي وئي.',
    followUpPaid: '{customer} ڪيترا پئسا ڏنا؟',
    confirmPreview: '{customerPrefix}{itemsPrefix}ڪل ₹{total}، ڏنا ₹{paid}، باقي ₹{pending}. محفوظ ڪجي؟'
  },
  kok: {
    saleSaved: 'जालें. {customer} हांची उधार बाकी आतां ₹{pending} आसा.',
    paymentSaved: 'पयशे जमा जाले. ₹{amount} मेळ्ळे. {customer} बाकी आतां ₹{balance}.',
    langSwitched: 'भास {name} निवडली.',
    followUpPaid: '{customer} हांणी कितले पयशे दिले?',
    confirmPreview: '{customerPrefix}{itemsPrefix}एकूण ₹{total}, दिले ₹{paid}, बाकी ₹{pending}. सेव्ह करूं?'
  },
  mai: {
    saleSaved: 'भ गेल। {customer} केर बाकी उधार आब ₹{pending} अछि।',
    paymentSaved: 'भुगतान दर्ज भ गेल। ₹{amount} भेटल। {customer} केर बाकी ₹{balance} अछि।',
    langSwitched: 'भाषा {name} चुनल गेल।',
    followUpPaid: '{customer} कतेक टाका देलनि?',
    confirmPreview: '{customerPrefix}{itemsPrefix}कुल ₹{total}, देल ₹{paid}, बाकी ₹{pending}। सेव करी?'
  },
  doi: {
    saleSaved: 'होई गेआ। {customer} दा बाकी उधार हून ₹{pending} ऐ।',
    paymentSaved: 'भुगतान दर्ज होई गेआ। ₹{amount} मिले। {customer} दा बाकी ₹{balance} ऐ।',
    langSwitched: 'भाशा {name} चुनी गेई।',
    followUpPaid: '{customer} ने किन्ने पैसे दित्ते?',
    confirmPreview: '{customerPrefix}{itemsPrefix}कुल ₹{total}, दित्ते ₹{paid}, बाकी ₹{pending}। सेव करिए?'
  },
  mni: {
    saleSaved: 'ꯂꯣꯏꯔꯦ꯫ {customer} ꯒꯤ ꯂꯦꯝꯍꯧꯕ ꯁꯦꯟꯐꯝ ꯍꯧꯖꯤꯛ ₹{pending} ꯅꯤ꯫',
    paymentSaved: 'ꯁꯦꯟ ꯂꯧꯕ ꯏꯔꯦ꯫ ₹{amount} ꯐꯪꯂꯦ꯫ {customer} ꯒꯤ ꯂꯦꯝꯍꯧꯕ ₹{balance} ꯅꯤ꯫',
    langSwitched: 'ꯂꯣꯟ {name} ꯈꯟꯂꯦ꯫',
    followUpPaid: '{customer} ꯅ ꯀꯌꯥ ꯄꯤꯈꯤꯕꯒꯦ?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ꯄꯨꯟꯅ ₹{total}, ꯄꯤꯕ ₹{paid}, ꯂꯦꯝꯍꯧꯕ ₹{pending}꯫ ꯁꯦꯚ ꯇꯧꯒꯗ꯭ꯔ?'
  },
  brx: {
    saleSaved: 'जाबाय। {customer} नि बाकी दासान्दि ₹{pending} दं।',
    paymentSaved: 'रां जमा जाबाय। ₹{amount} मोनबाय। {customer} नि बाकी ₹{balance}।',
    langSwitched: 'राव {name} सायखनाय जाबाय।',
    followUpPaid: '{customer} आ बेसेबां रां होखो?',
    confirmPreview: '{customerPrefix}{itemsPrefix}गासै ₹{total}, होनाय ₹{paid}, बाकी ₹{pending}। सेभ खालामगोन?'
  },
  sat: {
    saleSaved: 'ᱦᱩᱭᱮᱱᱟ᱾ {customer} ᱟᱜ ᱵᱟᱹᱠᱤ ᱱᱤᱛᱚᱜ ₹{pending} ᱢᱮᱱᱟᱜᱼᱟ᱾',
    paymentSaved: 'ᱴᱟᱠᱟ ᱡᱟᱢᱟ ᱮᱱᱟ᱾ ₹{amount} ᱧᱟᱢ ᱮᱱᱟ᱾ {customer} ᱵᱟᱹᱠᱤ ₹{balance}᱾',
    langSwitched: 'ᱯᱟᱹᱨᱥᱤ {name} ᱵᱟᱪᱷᱟᱣ ᱮᱱᱟ᱾',
    followUpPaid: '{customer} ᱛᱤᱱᱟᱹᱜ ᱴᱟᱠᱟᱭ ᱮᱢᱟᱫᱼᱟ?',
    confirmPreview: '{customerPrefix}{itemsPrefix}ᱢᱳᱴ ₹{total}, ᱮᱢ ᱟᱠᱟᱫ ₹{paid}, ᱵᱟᱹᱠᱤ ₹{pending}᱾ ᱥᱮᱵᱽ ᱟᱢ?'
  }
};

// Format localized reply string with variable interpolation, falling back cleanly to English
export function formatReply(langCode = 'en', key, vars = {}) {
  const normalized = (!langCode || langCode === 'auto') ? 'en' : langCode;
  const template = (REPLIES[normalized] && REPLIES[normalized][key]) || REPLIES.en[key] || '';
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : ''));
}

// Detect script or Tanglish/Hinglish keywords when language is set to 'auto'
export function detectCommandLanguage(text = '', selectedLang = 'auto', fallbackLang = 'en') {
  if (selectedLang && selectedLang !== 'auto') {
    return selectedLang;
  }
  if (!text) return fallbackLang || 'en';
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
  if (/[\u0980-\u09FF]/.test(text)) return 'bn';
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
  if (/[\u0A00-\u0A7F]/.test(text)) return 'pa';
  if (/[\u0B00-\u0B7F]/.test(text)) return 'or';
  if (/[\u0600-\u06FF]/.test(text)) return 'ur';

  const lower = text.toLowerCase();
  if (/\b(ku|arisi|ennai|kuduthaar|kuduthanga|mattum|yaaru|kadan|kudukkala|ennaku|aamaa|illa)\b/.test(lower)) return 'ta';
  if (/\b(ko|ne|chawal|rupaye|diye|diya|kitna|baaki|udhaar|haan|nahi)\b/.test(lower)) return 'hi';
  if (/\b(biyyam|icharu|ekkuva|baaki)\b/.test(lower)) return 'te';
  if (/\b(akki|kottaru|eshtu)\b/.test(lower)) return 'kn';
  if (/\b(tandul|dile|kitti)\b/.test(lower)) return 'mr';
  if (/\b(chaal|dilo|taka)\b/.test(lower)) return 'bn';
  return fallbackLang || 'en';
}
