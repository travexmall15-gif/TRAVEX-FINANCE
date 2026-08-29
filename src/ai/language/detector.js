/**
 * Q360 AI V2 — Language Detector
 */
class LanguageDetector {
  constructor() {
    this.supportedLanguages = ['sw', 'en', 'ar', 'fr', 'pt'];
  }

  async detect(text) {
    const lower = text.toLowerCase();
    
    // Simple heuristic detection
    if (lower.includes('habari') || lower.includes('asante') || lower.includes('mauzo')) {
      return { language: 'sw', confidence: 0.8 };
    }
    if (lower.includes('مرحبا') || lower.includes('شكرا')) {
      return { language: 'ar', confidence: 0.9 };
    }
    if (lower.includes('bonjour') || lower.includes('merci')) {
      return { language: 'fr', confidence: 0.85 };
    }
    if (lower.includes('olá') || lower.includes('obrigado')) {
      return { language: 'pt', confidence: 0.85 };
    }
    
    return { language: 'en', confidence: 0.7 };
  }
}

export { LanguageDetector };
