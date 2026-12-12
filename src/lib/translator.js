// Offline + Optional-Gemini Voice Translator across Indian Languages
// Works 100% offline with zero API keys; upgrades seamlessly if a Gemini key is provided.
import { getLanguageMeta } from './i18n.js';

// Common conversational & shopkeeper phrasebook (keyed by normalized intent/meaning)
const PHRASEBOOK = [
  {
    patterns: ['hello', 'hi', 'namaste', 'vanakkam', 'namaskaram', 'namaskar', 'salam', 'sat sri akal'],
    translations: {
      en: 'Hello! How can I help you?',
      ta: 'வணக்கம்! நான் உங்களுக்கு எப்படி உதவலாம்?',
      hi: 'नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?',
      te: 'నమస్కారం! నేను మీకు ఎలా సహాయం చేయగలను?',
      kn: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      ml: 'നമസ്കാരം! എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?',
      bn: 'নমস্কার! আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      mr: 'नमस्कार! मी तुम्हाला कशी मदत करू शकतो?',
      gu: 'નમસ્તે! હું તમને કેવી રીતે મદદ કરી શકું?',
      pa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
      or: 'ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      ur: 'السلام علیکم! میں آپ کی کیا مدد کر سکتا ہوں؟'
    }
  },
  {
    patterns: ['how are you', 'epdi irukinga', 'eppadi irukkeenga', 'kaise ho', 'kya haal hai', 'ela unnaru', 'hegiddira', 'kemon acho', 'kasa ahes', 'kem cho'],
    translations: {
      en: 'I am doing well, thank you! How are you?',
      ta: 'நான் நலமாக இருக்கிறேன், நன்றி! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      hi: 'मैं ठीक हूँ, धन्यवाद! आप कैसे हैं?',
      te: 'నేను బాగున్నాను, ధన్యవాదాలు! మీరు ఎలా ఉన్నారు?',
      kn: 'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು! ನೀವು ಹೇಗಿದ್ದೀರಿ?',
      ml: 'ഞാൻ സുഖമായിരിക്കുന്നു, നന്ദി! നിങ്ങൾക്ക് സുഖമാണോ?',
      bn: 'আমি ভালো আছি, ধন্যবাদ! আপনি কেমন আছেন?',
      mr: 'मी मजेत आहे, धन्यवाद! तुम्ही कसे आहात?',
      gu: 'હું મજામાં છું, આભાર! તમે કેમ છો?',
      pa: 'ਮੈਂ ਠੀਕ ਹਾਂ, ਧੰਨਵਾਦ! ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?',
      ur: 'میں ٹھیک ہوں، شکریہ! آپ کیسے ہیں؟'
    }
  },
  {
    patterns: ['thank you', 'thanks', 'nandri', 'dhanyawad', 'shukriya', 'dhanyavaad', 'நன்றி', 'धन्यवाद', 'शुक्रिया'],
    translations: {
      en: 'Thank you very much! Please visit again.',
      ta: 'மிக்க நன்றி! மீண்டும் வாருங்கள்.',
      hi: 'बहुत-बहुत धन्यवाद! फिर आइएगा।',
      te: 'చాలా ధన్యవాదాలు! మళ్ళీ రండి.',
      kn: 'ತುಂಬಾ ಧನ್ಯವಾದಗಳು! ಮತ್ತೆ ಬನ್ನಿ.',
      ml: 'വളരെ നന്ദി! വീണ്ടും വരൂ.',
      bn: 'অনেক ধন্যবাদ! আবার আসবেন।',
      mr: 'खूप खूप धन्यवाद! पुन्हा या.',
      gu: 'ખૂબ ખૂબ આભાર! ફરી આવજો.',
      pa: 'ਬਹੁਤ ਬਹੁਤ ਧੰਨਵਾਦ! ਫਿਰ ਆਉਣਾ।',
      ur: 'بہت بہت شکریہ! پھر تشریف لائیں۔'
    }
  },
  {
    patterns: ['how much', 'what is the price', 'price', 'rate', 'evvalavu', 'enna vilai', 'kitne ka hai', 'kitna hua', 'कितने का है', 'எவ்வளவு', 'விலை'],
    translations: {
      en: 'How much does this cost?',
      ta: 'இதன் விலை எவ்வளவு?',
      hi: 'यह कितने रुपये का है?',
      te: 'దీని ధర ఎంత?',
      kn: 'ಇದರ ಬೆಲೆ ಎಷ್ಟು?',
      ml: 'ഇതിന് എത്ര രൂപയാണ്?',
      bn: 'এটার দাম কত?',
      mr: 'याची किंमत किती आहे?',
      gu: 'આની કિંमत કેટલી છે?',
      pa: 'ਇਸ ਦੀ ਕੀਮਤ ਕਿੰਨੀ ਹੈ?',
      ur: 'اس کی قیمت کتنی ہے؟'
    }
  },
  {
    patterns: ['good morning', 'kaalai vanakkam', 'suprabhat', 'सुप्रभात', 'காலை வணக்கம்'],
    translations: {
      en: 'Good morning! Have a great day.',
      ta: 'காலை வணக்கம்! இனிய நாளாக அமையட்டும்.',
      hi: 'सुप्रभात! आपका दिन शुभ हो।',
      te: 'శుభోదయం! మీ రోజు శుభప్రదமாக ఉండాలి.',
      kn: 'ಶುಭೋದಯ! ನಿಮ್ಮ ದಿನ ಶುಭವಾಗಿರಲಿ.',
      ml: 'സുപ്രഭാതം! നല്ലൊരു ദിവസം ആശംസിക്കുന്നു.',
      bn: 'সুপ্রভাত! আপনার দিনটি শুভ হোক।',
      mr: 'सुप्रभात! तुमचा दिवस शुभ जावो.',
      gu: 'સુપ્રભાત! તમારો દિવસ શુભ રહે.',
      pa: 'ਸ਼ੁਭ ਸਵੇਰ! ਤੁਹਾਡਾ ਦਿਨ ਚੰਗਾ ਰਹੇ।'
    }
  },
  {
    patterns: ['what is your name', 'unga peyar enna', 'aapka naam kya hai', 'तुम्हारा नाम क्या है', 'உங்கள் பெயர் என்ன'],
    translations: {
      en: 'My name is LanAI, your voice assistant.',
      ta: 'என் பெயர் LanAI, உங்கள் குரல் உதவியாளர்.',
      hi: 'मेरा नाम LanAI है, आपका वॉइस असिस्टेंट।',
      te: 'నా పేరు LanAI, మీ వాయిస్ అసిస్టెంట్.',
      kn: 'ನನ್ನ ಹೆಸರು LanAI, ನಿಮ್ಮ ಧ್ವನಿ ಸಹಾಯಕ.',
      ml: 'എന്റെ പേര് LanAI എന്നാണ്, നിങ്ങളുടെ വോയ്സ് അസിസ്റ്റന്റ്.',
      bn: 'আমার নাম LanAI, আপনার ভয়েস অ্যাসিস্ট্যান্ট।',
      mr: 'माझे नाव LanAI आहे, तुमचा व्हॉइस असिस्टंट.',
      gu: 'મારું નામ LanAI છે, તમારો વૉઇસ આસિસ્ટન્ટ.',
      pa: 'ਮੇਰਾ ਨਾਮ LanAI ਹੈ, ਤੁਹਾਡਾ ਵੌਇਸ ਅਸਿਸਟੈਂਟ।'
    }
  },
  {
    patterns: ['please wait', 'konjam irunga', 'ek minute', 'ruko', 'थोड़ा रुकिए', 'கொஞ்சம் இருங்க'],
    translations: {
      en: 'Please wait a moment.',
      ta: 'தயவுசெய்து ஒரு நிமிடம் காத்திருக்கவும்.',
      hi: 'कृपया एक मिनट रुकिए।',
      te: 'దయచేసి ఒక్క నిమిషం ఆగండి.',
      kn: 'ದಯವಿಟ್ಟು ಒಂದು ನಿಮಿಷ ಕಾಯಿರಿ.',
      ml: 'ദയവായി ഒരു നിമിഷം കാത്തിരിക്കൂ.',
      bn: 'অনুগ্রহ করে একটু অপেক্ষা করুন।',
      mr: 'कृपया एक मिनिट थांबा.',
      gu: 'કૃપા કરીને એક મિનિટ રાહ જુઓ.',
      pa: 'ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਮਿੰਟ ਰੁਕੋ।'
    }
  },
  {
    patterns: ['sorry', 'mannichidunga', 'maaf kijiye', 'माफ़ कीजिए', 'மன்னிக்கவும்'],
    translations: {
      en: 'Sorry, please say that again.',
      ta: 'மன்னிக்கவும், தயவுசெய்து மீண்டும் சொல்லுங்கள்.',
      hi: 'माफ़ कीजिए, कृपया दोबारा बोलिए।',
      te: 'క్షమించండి, దయచేసి మళ్ళీ చెప్పండి.',
      kn: 'ಕ್ಷಮಿಸಿ, ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ.',
      ml: 'ക്ഷമിക്കണം, ദയവായി വീണ്ടും പറയൂ.',
      bn: 'দুঃখিত, অনুগ্রহ করে আবার বলুন।',
      mr: 'माफ करा, कृपया पुन्हा सांगा.',
      gu: 'માફ કરશો, કૃપા કરીને ફરી બોલો.',
      pa: 'ਮਾਫ਼ ਕਰਨਾ, ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਬੋਲੋ।'
    }
  },
  {
    patterns: ['i want', 'give me', 'venum', 'chahiye', 'kavali', 'beku', 'venam', 'चाहिए', 'வேண்டும்'],
    translations: {
      en: 'Please tell me which items you need.',
      ta: 'உங்களுக்கு என்ன பொருட்கள் வேண்டும் என்று சொல்லுங்கள்.',
      hi: 'कृपया बताएं आपको कौन सा सामान चाहिए।',
      te: 'మీకు ఏ సరుకులు కావాలో చెప్పండి.',
      kn: 'ನಿಮಗೆ ಯಾವ ಸಾಮಾನು ಬೇಕು ಎಂದು ಹೇಳಿ.',
      ml: 'നിങ്ങൾക്ക് ഏതൊക്കെ സാധനങ്ങൾ വേണമെന്ന് പറയൂ.',
      bn: 'আপনার কী কী জিনিস লাগবে বলুন।',
      mr: 'तुम्हाला कोणते सामान हवे आहे ते सांगा.',
      gu: 'તમારે કયો સામાન જોઈએ છે તે કહો.',
      pa: 'ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕਿਹੜਾ ਸਮਾਨ ਚਾਹੀਦਾ ਹੈ।'
    }
  }
];

// Bidirectional multilingual word glossary for offline sentence translation
const GLOSSARY = [
  { en: 'rice', ta: 'அரிசி', hi: 'चावल', te: 'బియ్యం', kn: 'ಅಕ್ಕಿ', ml: 'അരി', bn: 'চাল', mr: 'तांदूळ', gu: 'ચોખા', pa: 'ਚੌਲ', aliases: ['arisi', 'chawal', 'biyyam', 'akki', 'tandul', 'chaal'] },
  { en: 'oil', ta: 'எண்ணெய்', hi: 'तेल', te: 'నూనె', kn: 'ಎಣ್ಣೆ', ml: 'എണ്ണ', bn: 'তেল', mr: 'तेल', gu: 'તેલ', pa: 'ਤੇਲ', aliases: ['ennai', 'tel'] },
  { en: 'sugar', ta: 'சர்க்கரை', hi: 'चीनी', te: 'పంచదార', kn: 'ಸಕ್ಕರೆ', ml: 'പഞ്ചസാര', bn: 'চিনি', mr: 'साखर', gu: 'ખાંડ', pa: 'ਖੰਡ', aliases: ['sakkarai', 'cheeni', 'shakkar'] },
  { en: 'milk', ta: 'பால்', hi: 'दूध', te: 'పాలు', kn: 'ಹಾಲು', ml: 'പാൽ', bn: 'দুধ', mr: 'दूध', gu: 'દૂધ', pa: 'ਦੁੱਧ', aliases: ['paal', 'doodh'] },
  { en: 'dal', ta: 'பருப்பு', hi: 'दाल', te: 'పప్పు', kn: 'ಬೇಳೆ', ml: 'പരിപ്പ്', bn: 'ডাল', mr: 'डाळ', gu: 'દાળ', pa: 'ਦਾਲ', aliases: ['paruppu', 'daal'] },
  { en: 'wheat', ta: 'கோதுமை', hi: 'आटा', te: 'గోధుమ పిండి', kn: 'ಗೋಧಿ ಹಿಟ್ಟು', ml: 'ഗോതമ്പ്', bn: 'আটা', mr: 'गहू', gu: 'લોટ', pa: 'ਆਟਾ', aliases: ['atta', 'godhumai', 'gehu'] },
  { en: 'salt', ta: 'உப்பு', hi: 'नमक', te: 'ఉప్పు', kn: 'ಉಪ್ಪು', ml: 'ഉപ്പ്', bn: 'নুন', mr: 'मीठ', gu: 'મીઠું', pa: 'ਲੂਣ', aliases: ['uppu', 'namak'] },
  { en: 'tea', ta: 'தேநீர்', hi: 'चाय', te: 'టీ', kn: 'ಚಹಾ', ml: 'ചായ', bn: 'চা', mr: 'चहा', gu: 'ચા', pa: 'ਚਾਹ', aliases: ['chai'] },
  { en: 'water', ta: 'தண்ணீர்', hi: 'पानी', te: 'నీళ్ళు', kn: 'ನೀರು', ml: 'വെള്ളം', bn: 'জল', mr: 'पाणी', gu: 'પાણી', pa: 'ਪਾਣੀ', aliases: ['thanni', 'paani'] },
  { en: 'kg', ta: 'கிலோ', hi: 'किलो', te: 'కిలో', kn: 'ಕಿಲೋ', ml: 'കിലോ', bn: 'কেজি', mr: 'किलो', gu: 'કિલો', pa: 'ਕਿਲੋ', aliases: ['kilo', 'kilos'] },
  { en: 'packet', ta: 'பாக்கெட்', hi: 'पैकेट', te: 'ప్యాకెట్', kn: 'ಪ್ಯಾಕೆಟ್', ml: 'പാക്കറ്റ്', bn: 'প্যাকেট', mr: 'पॅकेट', gu: 'પેકેટ', pa: 'ਪੈਕੇਟ', aliases: ['pkt'] },
  { en: 'rupees', ta: 'ரூபாய்', hi: 'रुपये', te: 'రూపాయలు', kn: 'ರೂಪಾಯಿ', ml: 'രൂപ', bn: 'টাকা', mr: 'रुपये', gu: 'રૂપિયા', pa: 'ਰੁਪਏ', aliases: ['rupaye', 'roobai', 'rs', 'taka'] },
  { en: 'paid', ta: 'கொடுத்தார்', hi: 'दिए', te: 'చెల్లించారు', kn: 'ಕೊಟ್ಟರು', ml: 'നൽകി', bn: 'দিয়েছেন', mr: 'दिले', gu: 'આપ્યા', pa: 'ਦਿੱਤੇ', aliases: ['kuduthaar', 'kuduthanga', 'diye', 'diya'] },
  { en: 'credit', ta: 'கடன்', hi: 'उधार', te: 'బాకీ', kn: 'ಸಾಲ', ml: 'കടം', bn: 'বাকি', mr: 'उधार', gu: 'ઉધાર', pa: 'ਉਧਾਰ', aliases: ['kadan', 'udhaar', 'baaki', 'pending'] },
  { en: 'today', ta: 'இன்று', hi: 'आज', te: 'ఈరోజు', kn: 'ಇಂದು', ml: 'ഇന്ന്', bn: 'আজ', mr: 'आज', gu: 'આજે', pa: 'ਅੱਜ', aliases: ['aaj', 'inniku'] },
  { en: 'tomorrow', ta: 'நாளை', hi: 'कल', te: 'రేపు', kn: 'ನಾಳೆ', ml: 'നാളെ', bn: 'আগামীকাল', mr: 'उद्या', gu: 'આવતીકાલે', pa: 'ਕੱਲ੍ਹ', aliases: ['naalai', 'kal'] },
  { en: 'come', ta: 'வாருங்கள்', hi: 'आइए', te: 'రండి', kn: 'ಬನ್ನಿ', ml: 'വരൂ', bn: 'আসুন', mr: 'या', gu: 'આવો', pa: 'ਆਓ', aliases: ['vaanga', 'aao'] },
  { en: 'give', ta: 'கொடுங்கள்', hi: 'दीजिए', te: 'ఇవ్వండి', kn: 'ಕೊಡಿ', ml: 'തരൂ', bn: 'দিন', mr: 'द्या', gu: 'આપો', pa: 'ਦਿਓ', aliases: ['kudunga', 'do', 'de'] },
  { en: 'need', ta: 'வேண்டும்', hi: 'चाहिए', te: 'కావాలి', kn: 'ಬೇಕು', ml: 'വേണം', bn: 'চাই', mr: 'हवे', gu: 'જોઈએ', pa: 'ਚਾਹੀਦਾ', aliases: ['venum', 'want', 'chahiye'] },
  { en: 'yes', ta: 'ஆமாம்', hi: 'हाँ', te: 'అవును', kn: 'ಹೌದು', ml: 'അതെ', bn: 'হ্যাঁ', mr: 'होय', gu: 'હા', pa: 'ਹਾਂ', aliases: ['aamaa', 'haan', 'seri'] },
  { en: 'no', ta: 'இல்லை', hi: 'नहीं', te: 'కాదు', kn: 'ಇಲ್ಲ', ml: 'ഇല്ല', bn: 'না', mr: 'नाही', gu: 'ના', pa: 'ਨਹੀਂ', aliases: ['illa', 'nahi'] },
  { en: 'shop', ta: 'கடை', hi: 'दुकान', te: 'దుకాణం', kn: 'ಅಂಗಡಿ', ml: 'കട', bn: 'দোকান', mr: 'दुकान', gu: 'દુકાન', pa: 'ਦੁਕਾਨ', aliases: ['kadai', 'dukaan', 'store'] },
  { en: 'total', ta: 'மொத்தம்', hi: 'कुल', te: 'మొత్తం', kn: 'ಒಟ್ಟು', ml: 'ആകെ', bn: 'মোট', mr: 'एकूण', gu: 'કુલ', pa: 'ਕੁੱਲ', aliases: ['moththam', 'kul'] },
  { en: 'money', ta: 'பணம்', hi: 'पैसे', te: 'డబ్బు', kn: 'ಹಣ', ml: 'പണം', bn: 'টাকা', mr: 'पैसे', gu: 'પૈસા', pa: 'ਪੈਸੇ', aliases: ['panam', 'paisa', 'paise', 'cash'] },
  { en: 'good', ta: 'நல்லது', hi: 'अच्छा', te: 'మంచిది', kn: 'ಒಳ್ಳೆಯದು', ml: 'നല്ലത്', bn: 'ভালো', mr: 'चांगले', gu: 'સારું', pa: 'ਵਧੀਆ', aliases: ['nalla', 'accha'] },
  { en: 'please', ta: 'தயவுசெய்து', hi: 'कृपया', te: 'దయచేసి', kn: 'ದಯವಿಟ್ಟು', ml: 'ദയവായി', bn: 'অনুগ্রহ করে', mr: 'कृपया', gu: 'કૃપા કરીને', pa: 'ਕਿਰਪਾ ਕਰਕੇ', aliases: ['konjam'] }
];

// Offline translator
export function translateOffline(text, targetLang = 'en') {
  if (!text || !text.trim()) return '';
  const cleanTarget = (!targetLang || targetLang === 'auto') ? 'en' : targetLang;
  const lower = text.toLowerCase().trim();

  // 1. Exact/substring phrasebook match
  for (const entry of PHRASEBOOK) {
    if (entry.patterns.some(pat => lower.includes(pat))) {
      if (entry.translations[cleanTarget]) {
        return entry.translations[cleanTarget];
      }
      return entry.translations.en;
    }
  }

  // 2. Word-by-word glossary replacement preserving numbers & unknown proper nouns
  const tokens = text.trim().split(/\s+/);
  let replacedAny = false;

  const translatedTokens = tokens.map(tok => {
    const stripped = tok.replace(/[.,!?;:"'()]/g, '');
    const lowerTok = stripped.toLowerCase();

    for (const entry of GLOSSARY) {
      const allForms = [
        entry.en, entry.ta, entry.hi, entry.te, entry.kn, entry.ml, entry.bn, entry.mr, entry.gu, entry.pa,
        ...(entry.aliases || [])
      ].filter(Boolean).map(s => s.toLowerCase());

      if (allForms.includes(lowerTok)) {
        replacedAny = true;
        return entry[cleanTarget] || entry.en;
      }
    }
    return tok;
  });

  if (replacedAny) {
    return translatedTokens.join(' ');
  }

  // 3. Clean fallback if completely unrecognized offline
  return text.trim();
}

// Gemini-powered neural voice translation with silent offline fallback
export async function translateWithGeminiOrOffline(text, sourceLang = 'auto', targetLang = 'en', optionalKey = '') {
  const cleanTarget = (!targetLang || targetLang === 'auto') ? 'en' : targetLang;
  const targetMeta = getLanguageMeta(cleanTarget);
  const sourceMeta = getLanguageMeta(sourceLang);

  const envKey = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_LLM_API_KEY : '';
  const apiKey = (optionalKey || envKey || '').trim();

  if (!apiKey) {
    return {
      translatedText: translateOffline(text, cleanTarget),
      engine: 'offline',
      targetLang: cleanTarget
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const prompt = `Translate the following spoken message into natural, conversational ${targetMeta.englishName} (${targetMeta.native}) using native script. ${
      sourceLang && sourceLang !== 'auto' ? `Source language: ${sourceMeta.englishName}.` : ''
    } Return ONLY the translated sentence, nothing else.\n\nMessage: "${text}"`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        }),
        signal: controller.signal
      }
    );
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      const output = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (output) {
        return {
          translatedText: output.replace(/^["']|["']$/g, ''),
          engine: 'gemini',
          targetLang: cleanTarget
        };
      }
    }
  } catch (err) {
    console.warn('Gemini translation skipped/failed, using offline translator:', err.message);
  }

  return {
    translatedText: translateOffline(text, cleanTarget),
    engine: 'offline',
    targetLang: cleanTarget
  };
}
