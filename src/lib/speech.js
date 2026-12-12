// Browser Web Speech API wrapper (SpeechRecognition and SpeechSynthesis)
// Supports all 22 Indian language locales + English with graceful error handling
import { LANGUAGES } from './i18n.js';

const SpeechRecognition = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition || null)
  : null;

export function isSpeechSupported() {
  return SpeechRecognition !== null;
}

export function isSynthesisSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

// Map app language code to speech locale (all 22 Indian languages + English + Auto)
export function getSpeechLocale(langCode, lastLocale = 'en-IN') {
  if (!langCode || langCode === 'auto') {
    return lastLocale || 'en-IN';
  }
  const found = LANGUAGES.find(l => l.code === langCode);
  return found ? found.speechLocale : 'en-IN';
}

// Check spoken confirmation keywords across Indian languages (Romanized + Native scripts)
export function parseSpokenConfirmation(transcript) {
  if (!transcript) return null;
  const text = transcript.toLowerCase().trim();

  const yesKeywords = [
    'aamaa', 'aama', 'aamanga', 'seri', 'sari', 'ஆமா', 'ஆம்', 'சரி',
    'haan', 'ha', 'haanji', 'theek', 'हाँ', 'हां', 'ठीक', 'जी',
    'yes', 'ok', 'okay', 'confirm', 'save', 'correct',
    'avunu', 'అవును', 'houdu', 'ಹೌದು', 'athe', 'അതെ', 'হ্যাঁ', 'hoy', 'होय', 'હા', 'ਹਾਂ'
  ];
  const noKeywords = [
    'illa', 'illai', 'vendaam', 'இல்லை', 'இல்ல', 'வேண்டாம்',
    'nahi', 'nahin', 'na', 'mat karo', 'galat', 'thappu', 'नहीं', 'ना', 'रद्द',
    'no', 'cancel', 'reject', 'delete',
    'kaadu', 'ledu', 'కాదు', 'లేదు', 'ಇಲ್ಲ', 'ഇല്ല', 'না', 'nako', 'नाही', 'નહીં', 'ਨਹੀਂ'
  ];

  for (const word of yesKeywords) {
    if (text.includes(word)) return 'confirm';
  }
  for (const word of noKeywords) {
    if (text.includes(word)) return 'cancel';
  }
  return null;
}

export class VoiceController {
  constructor(options = {}) {
    this.locale = options.locale || 'en-IN';
    this.onResult = options.onResult || (() => {});
    this.onError = options.onError || (() => {});
    this.onStart = options.onStart || (() => {});
    this.onEnd = options.onEnd || (() => {});
    this.recognition = null;
    this.isListening = false;
    this.currentTranscript = '';
    this.hasFinalized = false;
  }

  setLocale(locale) {
    this.locale = locale;
    if (this.recognition) {
      this.recognition.lang = locale;
    }
  }

  start() {
    if (!SpeechRecognition) {
      this.onError({
        type: 'unsupported',
        message: 'Speech recognition is not supported in this browser. Please use Chrome or Edge.'
      });
      return false;
    }

    try {
      stopSpeaking();
      if (this.recognition) {
        try {
          this.recognition.abort();
        } catch (e) {}
      }

      this.recognition = new SpeechRecognition();
      this.recognition.lang = this.locale;
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
      this.hasFinalized = false;
      this.currentTranscript = '';

      this.recognition.onstart = () => {
        this.isListening = true;
        this.currentTranscript = '';
        this.hasFinalized = false;
        this.onStart();
      };

      this.recognition.onresult = (event) => {
        let interim = '';
        let final = '';
        for (let i = 0; i < event.results.length; ++i) {
          const piece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            final += (final ? ' ' : '') + piece;
          } else {
            interim += (interim ? ' ' : '') + piece;
          }
        }
        const text = (final || interim).trim();
        this.currentTranscript = text;
        if (final.trim() && !this.hasFinalized) {
          this.hasFinalized = true;
          this.onResult(final.trim(), true);
        } else if (text) {
          this.onResult(text, false);
        }
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        if (event.error === 'aborted') return;
        let userMessage = 'Audio error occurred.';
        switch (event.error) {
          case 'not-allowed':
          case 'service-not-allowed':
            userMessage = 'Microphone permission was denied. Please allow microphone in browser settings.';
            break;
          case 'no-speech':
            userMessage = "I couldn't hear clearly, please say it again.";
            break;
          case 'audio-capture':
            userMessage = 'No microphone was detected on this device.';
            break;
          case 'network':
            userMessage = 'Network issue with speech recognition. Text entry is available.';
            break;
          default:
            userMessage = `Voice recognition error: ${event.error}`;
        }
        this.onError({ type: event.error, message: userMessage });
      };

      this.recognition.onend = () => {
        this.isListening = false;
        // Only pass transcript on end if final result wasn't already dispatched
        const unfinalized = !this.hasFinalized && this.currentTranscript ? this.currentTranscript : '';
        this.onEnd(unfinalized);
      };

      this.recognition.start();
      return true;
    } catch (err) {
      console.error('Error starting recognition:', err);
      this.isListening = false;
      this.onError({ type: 'exception', message: err.message });
      return false;
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    this.isListening = false;
  }

  abort() {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {}
    }
    this.isListening = false;
  }
}

export function speak(text, locale = 'en-IN') {
  if (!isSynthesisSupported() || !text) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const matchingVoice = voices.find(v => v.lang === locale || v.lang.startsWith(locale.split('-')[0]));
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
    }

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis failed:', err);
  }
}

export function stopSpeaking() {
  if (isSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
}
