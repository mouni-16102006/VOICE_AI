// Rule-based offline NLP parser for Indian Kirana shops
// Supports native Unicode scripts + Romanized/phonetic + English across Indian languages
import { formatReply } from './i18n.js';

// Levenshtein distance calculation
export function levenshteinDistance(a, b) {
  if (!a || !b) return (a || '').length + (b || '').length;
  const s1 = a.toLowerCase().trim();
  const s2 = b.toLowerCase().trim();
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

// Normalize Unicode digits (Tamil, Devanagari, Bengali, Gujarati, Telugu, Kannada, Malayalam, Gurmukhi, Odia) to ASCII 0-9
export function normalizeDigits(str) {
  if (!str) return '';
  const digitMaps = [
    ['०','१','२','३','४','५','६','७','८','९'], // Devanagari
    ['௦','௧','௨','௩','௪','௫','௬','௭','௮','௯'], // Tamil
    ['০','১','২','৩','৪','৫','৬','৭','৮','৯'], // Bengali/Assamese
    ['૦','૧','૨','૩','૪','૫','૬','૭','૮','૯'], // Gujarati
    ['੦','੧','੨','੩','੪','੫','੬','੭','੮','੯'], // Gurmukhi
    ['୦','୧','୨','୩','୪','୫','୬','୭','୮','୯'], // Odia
    ['౦','౧','౨','౩','౪','౫','౬','౭','౮','౯'], // Telugu
    ['೦','೧','೨','೩','೪','೫','೬','೭','೮','೯'], // Kannada
    ['൦','൧','൨','൩','൪','൫','൬','൭','൮','൯']  // Malayalam
  ];
  let out = str;
  for (const digits of digitMaps) {
    for (let d = 0; d < 10; d++) {
      out = out.split(digits[d]).join(String(d));
    }
  }
  return out;
}

// Product dictionary with Romanized + Native Unicode script pan-India aliases
export const PRODUCT_ALIASES = {
  rice: [
    'arisi', 'rice', 'chawal', 'biyyam', 'akki', 'chaval', 'tandul', 'chaal', 'chokha', 'chamal', 'chaula', 'saul', 'ari', 'arisi-bag',
    'அரிசி', 'चावल', 'तांदूळ', 'బియ్యం', 'ಅಕ್ಕಿ', 'അരി', 'চাল', 'ચોખા', 'ਚੌਲ', 'ଚାଉଳ'
  ],
  oil: [
    'ennai', 'oil', 'tel', 'thailam', 'nunne', 'enne', 'vela', 'cookingoil', 'refinedoil',
    'எண்ணெய்', 'எண்ணை', 'तेल', 'నూనె', 'ಎಣ್ಣೆ', 'എണ്ണ', 'তেল', 'તેલ', 'ਤੇਲ', 'ତେଲ'
  ],
  sugar: [
    'sakkarai', 'sugar', 'cheeni', 'shakkar', 'chini', 'sakkare', 'panchadara', 'saakhar',
    'சர்க்கரை', 'சக்கரை', 'चीनी', 'शक्कर', 'साखर', 'పంచదార', 'ಸಕ್ಕರೆ', 'പഞ്ചസാര', 'চিনি', 'ખાંડ', 'ਖੰਡ'
  ],
  dal: [
    'paruppu', 'dal', 'daal', 'toor', 'thuvaram', 'chana', 'moong', 'pappu', 'bele',
    'பருப்பு', 'துவரம்', 'दाल', 'तूर', 'పప్పు', 'ಬೇಳೆ', 'പരിപ്പ്', 'ডাল', 'દાળ', 'ਦਾਲ'
  ],
  milk: [
    'paal', 'milk', 'doodh', 'dudh', 'paalu', 'haalu', 'dhoodh',
    'பால்', 'दूध', 'పాలు', 'ಹಾಲು', 'പാൽ', 'দুধ', 'દૂધ', 'ਦੁੱਧ'
  ],
  atta: [
    'godhumai', 'wheat', 'atta', 'gehu', 'godhi', 'godhuma', 'maavu', 'godhumai-maavu',
    'கோதுமை', 'மாவு', 'आटा', 'गेहूं', 'गहू', 'గోధుమ', 'ಗೋಧಿ', 'ഗോതമ്പ്', 'আটা', 'લોટ', 'ਆਟਾ'
  ],
  tea: [
    'tea', 'chai', 'theeneer', 'chaya', 'chaha', 'teapowder', 'thool',
    'டீ', 'தேநீர்', 'டீத்தூள்', 'चाय', 'चहा', 'టీ', 'ಚಹಾ', 'ചായ', 'চা', 'ચા', 'ਚਾਹ'
  ],
  salt: [
    'uppu', 'salt', 'namak', 'nun', 'meethu', 'noon',
    'உப்பு', 'नमक', 'मीठ', 'ఉప్పు', 'ಉಪ್ಪು', 'ഉപ്പ്', 'নুন', 'લবণ', 'મીઠું', 'ਲੂਣ'
  ],
  biscuit: [
    'biscuit', 'biskut', 'biskoo', 'biscuits',
    'பிஸ்கட்', 'बिस्कुट', 'बिस्किट', 'బిస్కెట్', 'ಬಿಸ್ಕೆಟ್', 'ബിസ്കറ്റ്', 'বিস্কুট'
  ],
  soap: [
    'soap', 'sabun', 'saboo', 'sabbu',
    'சோப்பு', 'சோப்', 'साबुन', 'सब्बू', 'సబ్బు', 'ಸಾಬೂನು', 'സോപ്പ്', 'সাবান', 'સાબુ'
  ]
};

// Known customer native-script transliteration map for seamless matching
const CUSTOMER_NATIVE_ALIASES = {
  'ரமேஷ்': 'Ramesh',
  'லட்சுமி': 'Lakshmi',
  'லக்சுமி': 'Lakshmi',
  'சர்மா': 'Sharma ji',
  'கவிதா': 'Kavitha',
  'முருகன்': 'Murugan',
  'रमेश': 'Ramesh',
  'लक्ष्मी': 'Lakshmi',
  'शर्मा': 'Sharma ji',
  'कविता': 'Kavitha',
  'मुरुगन': 'Murugan',
  'రమేష్': 'Ramesh',
  'లక్ష్మి': 'Lakshmi',
  'శర్మ': 'Sharma ji',
  'కవిత': 'Kavitha',
  'మురుగన్': 'Murugan',
  'ರಮೇಶ್': 'Ramesh',
  'ಲಕ್ಷ್ಮಿ': 'Lakshmi',
  'ಶರ್ಮಾ': 'Sharma ji',
  'রমেশ': 'Ramesh',
  'লক্ষ্মী': 'Lakshmi'
};

// Grammar particles & common words that should never match as products
const GRAMMAR_STOPWORDS = [
  'ku', 'kku', 'ko', 'ne', 'se', 'kitta', 'irundhu', 'to', 'from', 'ka', 'ki', 'ke', 'la', 'ge', 'nu', 'lai', 'gi', 'k',
  'and', 'or', 'in', 'on', 'at', 'with', 'by', 'of', 'for', 'the', 'a', 'an', 'gave', 'took', 'bought', 'sold',
  'rupees', 'rupaye', 'rupaiya', 'taka', 'tanka', 'toka', 'rs', 'roobai', 'rooba', 'inr',
  'mattum', 'kuduthaar', 'kuduthanga', 'kuduthu', 'thandha', 'diye', 'diya', 'paid', 'full',
  'icharu', 'kottaru', 'thannu', 'dilo', 'dile', 'aapya', 'ditte', 'dele', 'diyo', 'delak',
  'kadan', 'udhaar', 'baaki', 'last', 'entry', 'delete', 'cancel', 'undo', 'who', 'yaaru', 'kaun', 'kitna', 'evvalavu',
  // Native script stopwords
  'க்கு', 'கு', 'ரூபாய்', 'ரூபா', 'மட்டும்', 'கொடுத்தார்', 'கொடுத்தாங்க', 'கொடுத்தேன்', 'கடன்', 'பாக்கி', 'யார்', 'எவ்வளவு',
  'को', 'ने', 'से', 'रुपये', 'रुपए', 'रुपया', 'दिया', 'दिए', 'दी', 'सिर्फ', 'उधार', 'बाकी', 'कौन', 'कितना'
];

// Word to number mappings (Tamil, Hindi, Telugu, Kannada, Bengali, Marathi, English, Numerals)
const NUMBER_WORDS = {
  // English
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  hundred: 100, thousand: 1000, half: 0.5,
  // Tamil phonetic
  onnu: 1, ondru: 1, oru: 1, rendu: 2, irandu: 2, moonu: 3, moondru: 3, naalu: 4, naangu: 4,
  anju: 5, aindhu: 5, aaru: 6, ezhu: 7, ettu: 8, onbadhu: 9, pathu: 10, paththu: 10,
  irubadhu: 20, iruvadhu: 20, muppadhu: 30, naarpadhu: 40, aimbadhu: 50, arubadhu: 60,
  ezhubadhu: 70, enbadhu: 80, enbhadhu: 80, thonnooru: 90, nooru: 100, irunooru: 200,
  munnooru: 300, naanooru: 400, ainooru: 500, aanooru: 600, ezhunooru: 700, ennooru: 800,
  thollayiram: 900, aayiram: 1000, arai: 0.5,
  // Tamil script
  'ஒன்று': 1, 'ஒரு': 1, 'இரண்டு': 2, 'மூன்று': 3, 'நான்கு': 4, 'ஐந்து': 5,
  'ஆறு': 6, 'ஏழு': 7, 'எட்டு': 8, 'ஒன்பது': 9, 'பத்து': 10,
  'இருபது': 20, 'முப்பது': 30, 'நாற்பது': 40, 'ஐம்பது': 50, 'நூறு': 100, 'இருநூறு': 200, 'முந்நூறு': 300, 'ஐந்நூறு': 500, 'ஆயிரம்': 1000, 'அரை': 0.5,
  // Hindi / Marathi phonetic
  ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, che: 6,
  saat: 7, aath: 8, ath: 8, nau: 9, das: 10,
  gyarah: 11, barah: 12, terah: 13, chaudah: 14, pandrah: 15, solah: 16, satrah: 17, atharah: 18, unnis: 19,
  bees: 20, tees: 30, chaalis: 40, chalis: 40, pachas: 50, pachaas: 50, saath_hi: 60, sattar: 70, assi: 80, nabbe: 90,
  sau: 100, so: 100, hazaar: 1000, hazar: 1000, aadha: 0.5,
  // Hindi / Marathi script
  'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पाँच': 5, 'पांच': 5, 'छह': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10,
  'बीस': 20, 'तीस': 30, 'चालीस': 40, 'पचास': 50, 'सौ': 100, 'हजार': 1000, 'आधा': 0.5,
  // Telugu / Kannada / Bengali common words
  okati: 1, rendu_te: 2, moodu: 3, nalugu: 4, aidu: 5,
  ondu: 1, eradu: 2, mooru: 3, nalku: 4,
  ek_bn: 1, dui: 2, tin: 3, shau: 100, hajar: 1000
};

// Unit words (Romanized + Native scripts)
const UNIT_MAP = {
  kg: 'kg', kilo: 'kg', kilos: 'kg', kgs: 'kg',
  'கிலோ': 'kg', 'किलो': 'kg', 'किग्रा': 'kg', 'కిలో': 'kg', 'ಕಿಲೋ': 'kg', 'കിലോ': 'kg', 'কেজি': 'kg', 'किलो.': 'kg',
  g: 'g', gram: 'g', grams: 'g', gm: 'g', gms: 'g', 'கிராம்': 'g', 'ग्राम': 'g',
  packet: 'packet', packets: 'packet', pkt: 'packet', pkts: 'packet', pack: 'packet',
  'பாக்கெட்': 'packet', 'पैकेट': 'packet', 'पॅकेट': 'packet', 'ప్యాకెట్': 'packet', 'ಪ್ಯಾಕೆಟ್': 'packet', 'പാക്കറ്റ്': 'packet', 'প্যাকেট': 'packet',
  litre: 'litre', liter: 'litre', litres: 'litre', liters: 'litre', ltr: 'litre', l: 'litre',
  'லிட்டர்': 'litre', 'लीटर': 'litre', 'లిటర్': 'litre', 'ಲೀಟರ್': 'litre',
  piece: 'piece', pieces: 'piece', pc: 'piece', pcs: 'piece', 'பீஸ்': 'piece', 'पीस': 'piece',
  bottle: 'bottle', bottles: 'bottle', 'பாட்டில்': 'bottle', 'बोतल': 'bottle',
  box: 'box', boxes: 'box', 'பாக்ஸ்': 'box', 'डिब्बा': 'box',
  bag: 'bag', bags: 'bag', mootai: 'bag', thaili: 'bag', 'மூட்டை': 'bag', 'बोरी': 'bag'
};

// Customer honorifics to strip
const HONORIFICS = ['anna', 'ji', 'bhaiya', 'akka', 'thambi', 'uncle', 'aunty', 'sethji', 'chettiyar', 'sir', 'madam', 'जी', 'अण्णा', 'அண்ணா', 'அக்கா', 'भैया'];

// Strip non-letter/non-digit punctuation while PRESERVING all Unicode Indian script letters
function cleanToken(word) {
  if (!word) return '';
  return word.replace(/[.,!?;:"'()₹\[\]{}]/g, '').trim();
}

// Multi-word Hindi/Tamil composite number resolution helper
function extractCompoundNumber(tokens, startIndex) {
  let value = 0;
  let consumed = 0;
  let i = startIndex;

  while (i < tokens.length) {
    const raw = normalizeDigits(tokens[i]);
    const cleanWord = cleanToken(raw).toLowerCase().replace(/₹|rs\.?/gi, '');

    if (/^\d+(\.\d+)?$/.test(cleanWord)) {
      value = parseFloat(cleanWord);
      consumed = 1;
      i++;
      if (i < tokens.length) {
        const next = cleanToken(tokens[i]).toLowerCase();
        if (next === 'sau' || next === 'hundred' || next === 'nooru' || next === 'सौ' || next === 'நூறு') {
          value *= 100;
          consumed++;
        } else if (next === 'hazaar' || next === 'hazar' || next === 'thousand' || next === 'aayiram' || next === 'हजार' || next === 'ஆயிரம்') {
          value *= 1000;
          consumed++;
        }
      }
      break;
    }

    if (NUMBER_WORDS[cleanWord] !== undefined) {
      const num = NUMBER_WORDS[cleanWord];
      if (num < 10 && i + 1 < tokens.length) {
        const next = cleanToken(tokens[i + 1]).toLowerCase();
        if (next === 'sau' || next === 'hundred' || next === 'nooru' || next === 'सौ' || next === 'நூறு') {
          value = num * 100;
          consumed = 2;
          break;
        } else if (next === 'hazaar' || next === 'hazar' || next === 'thousand' || next === 'aayiram' || next === 'हजार' || next === 'ஆயிரம்') {
          value = num * 1000;
          consumed = 2;
          break;
        }
      }
      value = num;
      consumed = 1;
      break;
    }

    break;
  }

  return { value, consumed };
}

// Check if a word matches any known product (supports native Unicode scripts + Levenshtein <= 2)
export function matchProduct(word, knownProducts = []) {
  if (!word) return null;
  const clean = cleanToken(word).toLowerCase();
  if (!clean || clean.length < 2) return null;

  if (GRAMMAR_STOPWORDS.includes(clean)) return null;

  const isAscii = /^[a-z0-9-]+$/i.test(clean);

  // 1. Direct or fuzzy match with canonical aliases
  for (const [key, aliases] of Object.entries(PRODUCT_ALIASES)) {
    for (const alias of aliases) {
      const lowerAlias = alias.toLowerCase();
      if (clean === lowerAlias) {
        return { canonical: key, matchedAlias: alias, exact: true };
      }
      // For native scripts, also allow prefix/suffix containment (e.g. அரிசிக்கு / चावलको)
      if (!isAscii && !/^[a-z0-9-]+$/i.test(lowerAlias) && clean.includes(lowerAlias)) {
        return { canonical: key, matchedAlias: alias, exact: true };
      }
      if (isAscii && /^[a-z0-9-]+$/i.test(lowerAlias) && clean.length >= 4 && levenshteinDistance(clean, lowerAlias) <= 1) {
        return { canonical: key, matchedAlias: alias, exact: false };
      }
    }
  }

  // 2. Match with known products passed into parser
  for (const prod of knownProducts) {
    const prodName = prod.name ? prod.name.toLowerCase() : '';
    const aliases = prod.aliases || [];
    for (const alias of [prodName, ...aliases]) {
      const cleanAlias = cleanToken(alias).toLowerCase();
      if (!cleanAlias) continue;
      if (clean === cleanAlias) {
        return { canonical: prod.name, matchedAlias: alias, exact: true, product: prod };
      }
      if (isAscii && /^[a-z0-9-]+$/i.test(cleanAlias) && clean.length >= 4 && cleanAlias.length >= 4 && levenshteinDistance(clean, cleanAlias) <= 2) {
        return { canonical: prod.name, matchedAlias: alias, exact: false, product: prod };
      }
    }
  }

  return null;
}

// Clean customer name by removing honorifics and attached Tamil/Hindi case suffixes
export function cleanCustomerName(rawName) {
  if (!rawName) return '';
  let trimmed = cleanToken(rawName);
  // Strip attached Tamil suffix e.g. ரமேஷ்க்கு -> ரமேஷ், Rameshku -> Ramesh
  trimmed = trimmed.replace(/(க்கு|கு)$/, '');

  if (CUSTOMER_NATIVE_ALIASES[trimmed]) {
    return CUSTOMER_NATIVE_ALIASES[trimmed];
  }

  let parts = trimmed.split(/\s+/).map(p => p.trim()).filter(Boolean);
  parts = parts.filter(p => !HONORIFICS.includes(p.toLowerCase()));
  if (parts.length === 0) return trimmed;

  const joined = parts.map(p => (/^[a-z]/i.test(p) ? p.charAt(0).toUpperCase() + p.slice(1) : p)).join(' ');
  return CUSTOMER_NATIVE_ALIASES[joined] || joined;
}

// Extract all numbers from text (converting currency-prefixed & word numbers)
function extractNumbersFromText(text) {
  if (!text) return [];
  const normalized = normalizeDigits(text).replace(/₹\s*/g, '₹').replace(/\bRs\.?\s*/gi, 'Rs');
  const tokens = normalized.split(/[\s,]+/);
  const results = [];

  let i = 0;
  while (i < tokens.length) {
    const { value, consumed } = extractCompoundNumber(tokens, i);
    if (consumed > 0 && value > 0) {
      results.push(value);
      i += consumed;
    } else {
      i++;
    }
  }
  return results;
}

// Match known customers (Latin + Native scripts)
function matchKnownCustomer(text, knownCustomers = []) {
  if (!text) return null;

  // First check native script aliases directly in text
  for (const [nativeName, canonicalName] of Object.entries(CUSTOMER_NATIVE_ALIASES)) {
    if (text.includes(nativeName)) {
      return canonicalName;
    }
  }

  const words = text.split(/[\s,]+/);
  for (const word of words) {
    const clean = word.replace(/[^a-zA-Z]/g, '');
    if (!clean || clean.length < 3) continue;

    for (const cust of knownCustomers) {
      const custClean = cust.name.replace(/[^a-zA-Z]/g, '');
      if (clean.toLowerCase() === custClean.toLowerCase()) {
        return cust.name;
      }
      if (levenshteinDistance(clean.toLowerCase(), custClean.toLowerCase()) <= 1) {
        return cust.name;
      }
    }
  }
  return null;
}

const CURRENCY_TOKENS = new Set([
  'rupees', 'rupaye', 'rupaiya', 'taka', 'tanka', 'toka', 'roobai', 'rooba', 'rs', 'inr',
  'ரூபாய்', 'ரூபா', 'रुपये', 'रुपए', 'रुपया'
]);

// Extract items (qty, unit, name) supporting both "2 kg arisi" and "arisi 2 kg"
function extractItemsFromText(text, knownProducts = []) {
  const items = [];
  const tokens = normalizeDigits(text).split(/[\s,]+/);

  for (let i = 0; i < tokens.length; i++) {
    const { value: qty, consumed } = extractCompoundNumber(tokens, i);

    if (consumed > 0 && qty > 0) {
      let lookAheadIndex = i + consumed;
      let unit = 'unit';
      let hasExplicitUnit = false;

      if (lookAheadIndex < tokens.length) {
        const potentialUnit = cleanToken(tokens[lookAheadIndex]).toLowerCase();
        if (CURRENCY_TOKENS.has(potentialUnit)) {
          // This number is a rupee amount, not an item quantity
          i += consumed - 1;
          continue;
        }
        if (UNIT_MAP[potentialUnit]) {
          unit = UNIT_MAP[potentialUnit];
          hasExplicitUnit = true;
          lookAheadIndex++;
        }
      }

      if (lookAheadIndex < tokens.length) {
        const token = tokens[lookAheadIndex];
        const match = matchProduct(token, knownProducts);
        if (match) {
          const prodName = match.matchedAlias || match.canonical;
          items.push({ name: prodName, qty, unit, _explicitQty: true });
          i = lookAheadIndex;
          continue;
        }
      }

      // Handle "oil 1 packet" only if product immediately preceded AND had no explicit qty AND a real unit follows
      if (i > 0 && hasExplicitUnit) {
        const prevToken = tokens[i - 1];
        const matchPrev = matchProduct(prevToken, knownProducts);
        if (matchPrev) {
          const lastAdded = items.find(
            it => !it._explicitQty && it.name.toLowerCase() === (matchPrev.matchedAlias || matchPrev.canonical).toLowerCase()
          );
          if (lastAdded) {
            lastAdded.qty = qty;
            lastAdded.unit = unit;
            lastAdded._explicitQty = true;
            i = lookAheadIndex - 1;
            continue;
          }
        }
      }
    } else {
      const token = tokens[i];
      const match = matchProduct(token, knownProducts);
      if (match) {
        let unit = 'unit';
        if (i + 1 < tokens.length) {
          const nextToken = cleanToken(tokens[i + 1]).toLowerCase();
          if (UNIT_MAP[nextToken]) {
            unit = UNIT_MAP[nextToken];
          }
        }
        const already = items.some(it => it.name.toLowerCase() === (match.matchedAlias || match.canonical).toLowerCase());
        if (!already) {
          items.push({
            name: match.matchedAlias || match.canonical,
            qty: 1,
            unit,
            _explicitQty: false
          });
        }
      }
    }
  }

  return items.map(({ name, qty, unit }) => ({ name, qty, unit }));
}

// Main rule-based parse function
export function parse(transcript, knownCustomers = [], knownProducts = []) {
  if (!transcript || typeof transcript !== 'string') {
    return {
      intent: 'unknown',
      customer: null,
      supplier: null,
      items: [],
      total: 0,
      paid: 0,
      pending: 0,
      confidence: 0,
      missing: []
    };
  }

  const rawText = normalizeDigits(transcript.trim());
  const lowerText = rawText.toLowerCase();

  // 1. UNDO Intent (English + Romanized + Native scripts)
  const undoPatterns = [
    /\blast\s+(entry|transaction|sale)?\s*(delete|cancel|undo|remove)\b/i,
    /\b(undo|cancel|delete)\s+(last|entry|transaction)?\b/i,
    /\bthappu\s*(aayiduchu|aachu|panniten)?\s*(cancel|undo)?\b/i,
    /\bgalat\s*(ho\s*gaya)?\s*(cancel|delete|hatao)?\b/i,
    /(கடைசி|ரத்து|டெலிட்|தப்பு|நிறுத்து)/,
    /(पिछला|रद्द|डिलीट|हटाओ|गलत)/
  ];
  if (undoPatterns.some(pat => pat.test(lowerText))) {
    return {
      intent: 'undo',
      customer: null,
      supplier: null,
      items: [],
      total: 0,
      paid: 0,
      pending: 0,
      confidence: 0.95,
      missing: []
    };
  }

  // 2. REPORT QUERY Intent
  const reportQueryPatterns = [
    /\bwhich\s+item\s+(sold|sell|selling|sale)\s+(the\s+)?most\b/i,
    /\b(top|most|highest)\s+(selling|sold)\s*(item|product)?\b/i,
    /\b(aaj|today|inniku|aaj\s*ka)\s*(ka\s*)?(sale|sales|profit|collection|earning|income)\b/i,
    /\b(weekly|monthly|daily)\s*(report|sales|summary)\b/i,
    /\bprofit\s*(kitna|evvalavu|how\s*much)\b/i,
    /(இன்றைய\s*விற்பனை|அதிகம்\s*விற்ற|லாபம்)/,
    /(आज\s*की\s*बिक्री|सबसे\s*ज्यादा\s*बिका|मुनाफा)/
  ];
  if (reportQueryPatterns.some(pat => pat.test(lowerText))) {
    return {
      intent: 'report_query',
      customer: null,
      supplier: null,
      items: [],
      total: 0,
      paid: 0,
      pending: 0,
      confidence: 0.95,
      missing: []
    };
  }

  // 3. CREDIT QUERY Intent
  const creditQueryPatterns = [
    /\byaaru\s+(innum\s+)?kadan\b/i,
    /\bkadan\s+(yaaru|kudukkala|evvalavu|pending)\b/i,
    /\bwho\s+(owes|has\s+pending|pending\s+credit)\b/i,
    /\b(kisko|kiska|kiski)\s+(baaki|udhaar|dena)\b/i,
    /\b(pending\s+credit|total\s+udhaar|udhaar\s+list)\b/i,
    /(யார்.*கடன்|கடன்.*யார்|கடன்.*எவ்வளவு)/,
    /(किसका.*उधार|उधार.*बाकी|कितना.*उधार)/
  ];
  if (creditQueryPatterns.some(pat => pat.test(lowerText))) {
    return {
      intent: 'credit_query',
      customer: null,
      supplier: null,
      items: [],
      total: 0,
      paid: 0,
      pending: 0,
      confidence: 0.95,
      missing: []
    };
  }

  // 4. STOCK QUERY Intent
  const stockQueryPatterns = [
    /\b(stock|item|samaan)\s+(kammi|kam|bacha|remaining|available|check)\b/i,
    /\blow\s*stock\b/i,
    /\bkitna\s+(stock|chawal|arisi|oil|sugar)\s+bacha\b/i,
    /\benna\s+stock\b/i,
    /(ஸ்டாக்|இருப்பு\s*குறைவு)/,
    /(कम\s*स्टॉक|कितना\s*स्टॉक)/
  ];
  if (stockQueryPatterns.some(pat => pat.test(lowerText))) {
    return {
      intent: 'stock_query',
      customer: null,
      supplier: null,
      items: [],
      total: 0,
      paid: 0,
      pending: 0,
      confidence: 0.9,
      missing: []
    };
  }

  // 5. PAYMENT RECEIVED Intent
  const paymentVerbPatterns = /(\b(diye|diya|kuduthaar|kuduthanga|kuduthu|thandha|paid|received|chukaaye|jama\s*kiya|icharu|kottaru|thannu|dilo|dile|aapya|ditte|dele|diyo|delak)\b|கொடுத்தார்|கொடுத்தாங்க|கொடுத்தேன்|दिया|दिए|दी|जमा)/i;
  const extractedItems = extractItemsFromText(rawText, knownProducts);
  const hasUnitWords = /(\b(kg|kilo|packet|pkt|litre|bottle)\b|கிலோ|பாக்கெட்|किलो|पैकेट)/i.test(lowerText);
  const isSaleContext = extractedItems.length > 0 || hasUnitWords;

  if (paymentVerbPatterns.test(lowerText) && !isSaleContext) {
    let detectedCustomer = null;
    let detectedAmount = 0;

    const matchCustParticle = rawText.match(/^([^\d]+?)\s+(ne|ko|se|ku|kku|kitta|ki|ge|nu|ke|la|lai|gi|ने|को|से|க்கு)\s+/i);
    const numbers = extractNumbersFromText(rawText);
    if (numbers.length > 0) {
      detectedAmount = numbers[numbers.length - 1];
    }

    if (matchCustParticle) {
      detectedCustomer = cleanCustomerName(matchCustParticle[1]);
    } else {
      detectedCustomer = matchKnownCustomer(rawText, knownCustomers);
    }

    if (!detectedCustomer) {
      const firstWord = rawText.split(/[\s,]+/)[0];
      if (firstWord && !/^\d+$/.test(firstWord) && !['Paid', 'Received', 'Payment'].includes(firstWord)) {
        detectedCustomer = cleanCustomerName(firstWord);
      }
    }

    if (detectedCustomer && detectedAmount > 0) {
      return {
        intent: 'payment_received',
        customer: detectedCustomer,
        supplier: null,
        items: [],
        total: detectedAmount,
        paid: detectedAmount,
        pending: 0,
        confidence: 0.95,
        missing: []
      };
    }
  }

  // 6. EXPENSE Intent
  const expensePatterns = /(\b(bill|electricity|rent|chai|tea|auto|transport|snack|expense|kharcha)\b|செலவு|खर्चा|बिजली)/i;
  if (expensePatterns.test(lowerText) && !/\b(ku|ko|ne)\b/.test(lowerText) && !isSaleContext) {
    const nums = extractNumbersFromText(rawText);
    const amount = nums.length > 0 ? nums[nums.length - 1] : 0;
    return {
      intent: 'expense',
      customer: null,
      supplier: null,
      items: [],
      total: amount,
      paid: amount,
      pending: 0,
      confidence: 0.85,
      missing: amount === 0 ? ['amount'] : []
    };
  }

  // 7. PURCHASE Intent
  const purchasePatterns = /\b(supplier|vaanginen|khareeda|purchase|bought|stock\s+entry)\b/i;
  if (purchasePatterns.test(lowerText)) {
    const nums = extractNumbersFromText(rawText);
    const total = nums.length > 0 ? nums[nums.length - 1] : 0;
    return {
      intent: 'purchase',
      customer: null,
      supplier: 'Wholesale Supplier',
      items: extractedItems,
      total,
      paid: total,
      pending: 0,
      confidence: 0.85,
      missing: []
    };
  }

  // 8. SALE Intent
  return parseSale(rawText, knownCustomers, knownProducts, extractedItems);
}

// Detailed parsing for Sale Intent
function parseSale(rawText, knownCustomers = [], knownProducts = [], preExtractedItems = null) {
  const missing = [];
  let confidence = 0.88;
  const lower = rawText.toLowerCase();

  // 1. Identify Customer (match explicit particles OR attached Tamil/Hindi suffix OR known customer OR leading name)
  let customer = null;
  const particleMatch = rawText.match(/^([^\d,]+?)\s+(ku|kku|ko|kitta|se|ne|ki|ge|nu|ke|la|lai|gi|to|from|ने|को|से|க்கு)(?=$|[\s,.;!?])/i);
  if (particleMatch) {
    customer = cleanCustomerName(particleMatch[1]);
  } else {
    // Check attached Tamil suffix e.g. "ரமேஷ்க்கு ..." or "Rameshku ..."
    const firstWord = rawText.trim().split(/[\s,]+/)[0];
    if (firstWord && /(க்கு|ku)$/i.test(firstWord) && firstWord.length > 3) {
      customer = cleanCustomerName(firstWord);
    } else {
      customer = matchKnownCustomer(rawText, knownCustomers);
      if (!customer && firstWord) {
        const stripped = cleanToken(firstWord);
        if (stripped && !/^\d/.test(stripped) && !matchProduct(stripped, knownProducts) && !GRAMMAR_STOPWORDS.includes(stripped.toLowerCase()) && NUMBER_WORDS[stripped.toLowerCase()] === undefined) {
          if (/^[A-Z]/.test(stripped) || /[^\x00-\x7F]/.test(stripped)) {
            customer = cleanCustomerName(stripped);
          }
        }
      }
    }
  }

  // 2. Identify Items
  const items = preExtractedItems || extractItemsFromText(rawText, knownProducts);

  // 3. Identify Total & Paid Amount
  let total = 0;
  let paid = 0;
  let isPaidExplicit = false;

  // Check explicit paid patterns (both "100 paid" / "100 mattum kuduthaar" / "100 கொடுத்தார்" / "100 दिया" AND "paid 100" / "paid ₹100")
  const paidSuffixRegex = /((?:[^\s,]+\s+){0,2}[^\s,]+)\s*(mattum\s*|மட்டும்\s*|सिर्फ\s*)?(kuduthaar|kuduthanga|kuduthu|thandha|diye|diya|chukaaye|paid|jama|icharu|kottaru|thannu|dilo|dile|aapya|ditte|dele|diyo|delak|கொடுத்தார்|கொடுத்தாங்க|கொடுத்தேன்|दिया|दिए|दी)/i;
  const paidPrefixRegex = /(?:paid|gave|received|கொடுத்தது|दिया)\s*(?:₹|rs\.?)?\s*(\d+(?:\.\d+)?)/i;

  const paidSuffixMatch = rawText.match(paidSuffixRegex);
  const paidPrefixMatch = rawText.match(paidPrefixRegex);

  if (paidPrefixMatch) {
    paid = parseFloat(paidPrefixMatch[1]);
    isPaidExplicit = true;
  } else if (paidSuffixMatch) {
    const rawPaidToken = paidSuffixMatch[1].trim();
    const parsedPaid = extractNumbersFromText(rawPaidToken);
    if (parsedPaid.length > 0) {
      paid = parsedPaid[parsedPaid.length - 1];
      isPaidExplicit = true;
    }
  }

  // Match currency amounts: BOTH suffix ("300 rupees", "300 ரூபாய்", "300 रुपये") AND prefix ("₹300", "Rs. 300")
  const rupeeMatches = [];
  const rupeeSuffixRegex = /((?:[^\s,]+\s+){0,2}[^\s,]+)\s*(rupees|rupaye|rupaiya|taka|tanka|toka|roobai|rooba|rs\.?|inr|ரூபாய்|ரூபா|रुपये|रुपए|रुपया)(?=$|[\s,.;!?])/gi;
  const rupeePrefixRegex = /(?:₹|rs\.?)\s*(\d+(?:\.\d+)?)/gi;

  let m;
  while ((m = rupeePrefixRegex.exec(rawText)) !== null) {
    rupeeMatches.push(parseFloat(m[1]));
  }
  while ((m = rupeeSuffixRegex.exec(rawText)) !== null) {
    const nums = extractNumbersFromText(m[1].trim());
    if (nums.length > 0) {
      rupeeMatches.push(nums[nums.length - 1]);
    }
  }

  if (rupeeMatches.length > 0) {
    total = rupeeMatches[0];
    if (rupeeMatches.length > 1 && !isPaidExplicit) {
      paid = rupeeMatches[1];
      isPaidExplicit = true;
    }
  } else {
    const allNumbers = extractNumbersFromText(rawText);
    const itemQtys = items.map(i => i.qty);
    const nonQtyNumbers = allNumbers.filter(n => !itemQtys.includes(n));

    if (nonQtyNumbers.length >= 2) {
      total = Math.max(...nonQtyNumbers);
      paid = Math.min(...nonQtyNumbers);
      isPaidExplicit = true;
    } else if (nonQtyNumbers.length === 1) {
      total = nonQtyNumbers[0];
    }
  }

  // Full paid / Full credit keywords
  if (/(\b(full\s*paid|paid\s*full|muzhu\s*panam|pura\s*diya|poora\s*diya|cash)\b|முழு\s*பணம்|पूरा\s*दिया)/i.test(lower)) {
    paid = total;
    isPaidExplicit = true;
  }
  if (/(\b(full\s*kadan|muzhu\s*kadan|poora\s*udhaar|pura\s*baaki|nothing\s*paid|credit\s*only|on\s*credit)\b|முழு\s*கடன்|पूरा\s*उधार)/i.test(lower)) {
    paid = 0;
    isPaidExplicit = true;
  }

  // Strict arithmetic
  const pending = Math.max(0, (total || 0) - (paid || 0));

  // Missing Fields
  if (!customer) missing.push('customer');
  if (items.length === 0) missing.push('items');
  if (!total || total === 0) missing.push('total');
  if (!isPaidExplicit && total > 0) missing.push('paid');

  if (missing.length > 0) {
    confidence = Math.max(0.4, confidence - (missing.length * 0.15));
  }
  if (total > 10000) {
    confidence = 0.65;
  }

  return {
    intent: 'sale',
    customer,
    supplier: null,
    items,
    total,
    paid,
    pending,
    confidence,
    missing
  };
}

// Generate single short follow-up question for missing field in the active language
export function getFollowUpQuestion(parsed, language = 'en') {
  if (!parsed || !parsed.missing || parsed.missing.length === 0) return null;

  const missing = parsed.missing[0];
  const cust = parsed.customer || 'Customer';

  if (missing === 'paid') {
    return formatReply(language, 'followUpPaid', { customer: cust });
  }
  if (missing === 'customer') {
    return formatReply(language, 'followUpCustomer');
  }
  if (missing === 'total') {
    return formatReply(language, 'followUpTotal');
  }

  return formatReply(language, 'followUpCustomer');
}

// Format spoken preview of parsed result in the active language
export function formatConfirmationPreview(parsed, language = 'en') {
  if (!parsed) return '';

  const { customer, items = [], total = 0, paid = 0, pending = 0 } = parsed;
  const itemsStr = items.map(i => `${i.qty} ${i.unit} ${i.name}`).join(', ');
  const customerPrefix = customer ? `${customer}, ` : '';
  const itemsPrefix = itemsStr ? `${itemsStr}, ` : '';

  return formatReply(language, 'confirmPreview', {
    customerPrefix,
    itemsPrefix,
    total,
    paid,
    pending
  });
}

// Optional LLM upgrade handler with seamless silent fallback
export async function parseWithOptionalLlm(transcript, knownCustomers = [], knownProducts = []) {
  const ruleResult = parse(transcript, knownCustomers, knownProducts);

  const apiKey = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_LLM_API_KEY : null;
  if (!apiKey || !apiKey.trim()) {
    return ruleResult;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Extract kirana transaction JSON from "${transcript}". Return ONLY JSON with keys: intent, customer, items (array of {name, qty, unit}), total, paid, pending.`
          }]
        }]
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsedLlm = JSON.parse(jsonMatch[0]);
          return {
            ...ruleResult,
            ...parsedLlm,
            confidence: 0.95
          };
        }
      }
    }
  } catch (err) {
    console.warn('Optional LLM parsing skipped or failed, using rule-based parser:', err.message);
  }

  return ruleResult;
}
