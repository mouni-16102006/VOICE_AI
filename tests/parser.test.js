import { describe, it, expect } from 'vitest';
import { parse, levenshteinDistance, getFollowUpQuestion, formatConfirmationPreview } from '../src/lib/parser.js';
import { LANGUAGES, getTranslation, formatReply, detectCommandLanguage } from '../src/lib/i18n.js';
import { translateOffline } from '../src/lib/translator.js';

const mockCustomers = [
  { id: '1', name: 'Ramesh' },
  { id: '2', name: 'Lakshmi' },
  { id: '3', name: 'Sharma ji' },
  { id: '4', name: 'Kavitha' },
  { id: '5', name: 'Murugan' }
];

const mockProducts = [
  { id: '1', name: 'Arisi (Rice)', aliases: ['arisi', 'rice', 'chawal'] },
  { id: '2', name: 'Ennai (Cooking Oil)', aliases: ['ennai', 'oil', 'tel'] },
  { id: '3', name: 'Sakkarai (Sugar)', aliases: ['sakkarai', 'sugar', 'cheeni'] },
  { id: '4', name: 'Paruppu (Toor Dal)', aliases: ['paruppu', 'dal'] },
  { id: '5', name: 'Godhumai (Atta)', aliases: ['godhumai', 'atta'] }
];

describe('DukaanAI Parser - Acceptance Sentences', () => {
  it('a) should parse sale with credit correctly: "Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar"', () => {
    const input = 'Ramesh ku 2 kg arisi, 1 oil packet, 300 rupees, 100 mattum kuduthaar';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('sale');
    expect(result.customer).toBe('Ramesh');
    expect(result.total).toBe(300);
    expect(result.paid).toBe(100);
    expect(result.pending).toBe(200);
    expect(result.items.length).toBeGreaterThanOrEqual(2);

    const hasRice = result.items.some(i => i.name.toLowerCase().includes('arisi') || i.name.toLowerCase().includes('rice'));
    const hasOil = result.items.some(i => i.name.toLowerCase().includes('oil') || i.name.toLowerCase().includes('ennai'));
    expect(hasRice).toBe(true);
    expect(hasOil).toBe(true);
  });

  it('b) should parse payment received: "Lakshmi ne 200 rupaye diye"', () => {
    const input = 'Lakshmi ne 200 rupaye diye';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('payment_received');
    expect(result.customer).toBe('Lakshmi');
    expect(result.paid).toBe(200);
  });

  it('c) should parse credit query: "Yaaru innum kadan kudukkala?"', () => {
    const input = 'Yaaru innum kadan kudukkala?';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('credit_query');
  });

  it('d) should parse report query: "Which item sold the most this week?"', () => {
    const input = 'Which item sold the most this week?';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('report_query');
  });

  it('e) should parse undo command: "last entry delete"', () => {
    const input = 'last entry delete';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('undo');
  });

  it('f) should parse sale with missing paid amount and trigger follow-up: "Sharma ji ko 1 kg chawal 80 rupees"', () => {
    const input = 'Sharma ji ko 1 kg chawal 80 rupees';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('sale');
    expect(result.customer).toBe('Sharma');
    expect(result.total).toBe(80);
    expect(result.missing).toContain('paid');

    const followUp = getFollowUpQuestion(result, 'en');
    expect(followUp).toBeDefined();
    expect(followUp.toLowerCase()).toContain('sharma');
  });
});

describe('DukaanAI Parser - Multilingual & Fuzzy Capabilities', () => {
  it('should calculate Levenshtein distance accurately', () => {
    expect(levenshteinDistance('arisi', 'arisi')).toBe(0);
    expect(levenshteinDistance('arisi', 'arisi1')).toBe(1);
    expect(levenshteinDistance('chawal', 'chaval')).toBe(1);
    expect(levenshteinDistance('sugar', 'shugar')).toBe(1);
  });

  it('should parse Tamil number words (e.g. rendu, nooru)', () => {
    const input = 'Murugan ku rendu kg arisi nooru rupees full paid';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('sale');
    expect(result.total).toBe(100);
    expect(result.paid).toBe(100);
    expect(result.pending).toBe(0);
  });

  it('should parse Hindi number words (e.g. ek, do sau)', () => {
    const input = 'Lakshmi ko ek packet oil do sau rupaye full paid';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.intent).toBe('sale');
    expect(result.total).toBe(200);
    expect(result.paid).toBe(200);
  });

  it('should flag transactions over 10000 with low confidence to force confirmation', () => {
    const input = 'Ramesh ku 10 bag arisi 15000 rupees full paid';
    const result = parse(input, mockCustomers, mockProducts);

    expect(result.total).toBe(15000);
    expect(result.confidence).toBeLessThan(0.7);
  });

  it('should support all 22 scheduled Indian languages plus English and Auto-detect in LanAI i18n', () => {
    expect(LANGUAGES.length).toBe(24);
    const codes = LANGUAGES.map(l => l.code);
    for (const reqCode of ['ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa', 'or', 'as', 'ur', 'sa', 'ne', 'ks', 'sd', 'kok', 'mai', 'doi', 'mni', 'brx', 'sat', 'en', 'auto']) {
      expect(codes).toContain(reqCode);
      const tr = getTranslation(reqCode);
      expect(tr.appTitle).toContain('LanAI');
      expect(tr.navHome).toBeTruthy();
    }
  });

  it('should parse pan-India regional sale phrasing (e.g. Marathi / Bengali / Telugu)', () => {
    const mrResult = parse('Ramesh la 2 kg tandul 300 rupees 100 dile', mockCustomers, mockProducts);
    expect(mrResult.intent).toBe('sale');
    expect(mrResult.customer).toBe('Ramesh');
    expect(mrResult.total).toBe(300);
    expect(mrResult.paid).toBe(100);
    expect(mrResult.pending).toBe(200);

    const bnResult = parse('Lakshmi ke 200 taka dilo', mockCustomers, mockProducts);
    expect(bnResult.intent).toBe('payment_received');
    expect(bnResult.customer).toBe('Lakshmi');
    expect(bnResult.paid).toBe(200);
  });

  it('should format replies, confirmation previews, and follow-up questions in the selected Indian language', () => {
    const sampleParsed = {
      customer: 'Ramesh',
      items: [{ name: 'arisi', qty: 2, unit: 'kg' }],
      total: 300,
      paid: 100,
      pending: 200,
      missing: ['paid']
    };

    // Tamil reply
    expect(formatReply('ta', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('முடிந்தது');
    expect(formatConfirmationPreview(sampleParsed, 'ta')).toContain('சேமிக்கவா');
    expect(getFollowUpQuestion(sampleParsed, 'ta')).toContain('எவ்வளவு');

    // Hindi reply
    expect(formatReply('hi', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('हो गया');
    expect(formatConfirmationPreview(sampleParsed, 'hi')).toContain('सेव करें');

    // Telugu, Kannada, Bengali, Marathi, Gujarati, Punjabi replies
    expect(formatReply('te', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('పూర్తయింది');
    expect(formatReply('kn', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('ಮುಗಿಯಿತು');
    expect(formatReply('bn', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('হয়ে গেছে');
    expect(formatReply('mr', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('झाले');
    expect(formatReply('gu', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('થઈ ગયું');
    expect(formatReply('pa', 'saleSaved', { customer: 'Ramesh', pending: 200 })).toContain('ਹੋ ਗਿਆ');

    // Auto-detect should recognize Tanglish/Hinglish/native script commands
    expect(detectCommandLanguage('Ramesh ku 2 kg arisi', 'auto')).toBe('ta');
    expect(detectCommandLanguage('Lakshmi ne 200 rupaye diye', 'auto')).toBe('hi');
    // Selected language should override auto-detect
    expect(detectCommandLanguage('Ramesh ku 2 kg arisi', 'mr')).toBe('mr');
  });

  it('should accurately parse native Tamil/Hindi SpeechRecognition transcripts and ₹ prefix amounts', () => {
    const tamilVoice = parse('ரமேஷ்க்கு 2 கிலோ அரிசி, 1 எண்ணெய் பாக்கெட், 300 ரூபாய், 100 மட்டும் கொடுத்தார்', mockCustomers, mockProducts);
    expect(tamilVoice.intent).toBe('sale');
    expect(tamilVoice.customer).toBe('Ramesh');
    expect(tamilVoice.total).toBe(300);
    expect(tamilVoice.paid).toBe(100);
    expect(tamilVoice.pending).toBe(200);
    expect(tamilVoice.items.length).toBeGreaterThanOrEqual(2);

    const hindiVoice = parse('रमेश को 2 किलो चावल 300 रुपये 100 दिया', mockCustomers, mockProducts);
    expect(hindiVoice.intent).toBe('sale');
    expect(hindiVoice.customer).toBe('Ramesh');
    expect(hindiVoice.total).toBe(300);
    expect(hindiVoice.paid).toBe(100);
    expect(hindiVoice.pending).toBe(200);

    const hindiPay = parse('लक्ष्मी ने 200 रुपये दिए', mockCustomers, mockProducts);
    expect(hindiPay.intent).toBe('payment_received');
    expect(hindiPay.customer).toBe('Lakshmi');
    expect(hindiPay.paid).toBe(200);

    const engPrefix = parse('Ramesh 2 kg rice ₹300 paid 100', mockCustomers, mockProducts);
    expect(engPrefix.intent).toBe('sale');
    expect(engPrefix.customer).toBe('Ramesh');
    expect(engPrefix.total).toBe(300);
    expect(engPrefix.paid).toBe(100);
    expect(engPrefix.pending).toBe(200);
  });

  it('should translate common phrases and kirana terms offline across Indian languages', () => {
    expect(translateOffline('Hello', 'ta')).toContain('வணக்கம்');
    expect(translateOffline('Thank you', 'hi')).toContain('धन्यवाद');
    expect(translateOffline('2 kg rice', 'ta')).toContain('அரிசி');
    expect(translateOffline('2 kg rice', 'hi')).toContain('चावल');
  });
});
