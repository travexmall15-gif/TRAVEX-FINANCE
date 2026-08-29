/**
 * Q360 AI V2 — Language Detector
 * 
 * Detects input language and normalizes for processing.
 */

class LanguageDetector {
  constructor() {
    this.primaryLanguages = ['sw', 'en', 'ar', 'fr', 'pt'];
    this.languagePatterns = {
      sw: /(habari|asante|tafadhali|nipe|mauzo|stoki|fedha|biashara)/i,
      en: /(hello|thank|please|give|sales|stock|money|business)/i,
      ar: /(مرحبا|شكرا|من فضلك|مبيعات|مخزون|مال|أعمال)/,
      fr: /(bonjour|merci|s'il|ventes|stock|argent|affaires)/i,
      pt: /(olá|obrigado|por favor|vendas|estoque|dinheiro|negócios)/i
    };
  }

  detect(text) {
    if (!text || text.trim().length === 0) {
      return 'sw'; // Default to Swahili
    }

    // Check for Arabic script first
    if (/[\u0600-\u06FF]/.test(text)) {
      return 'ar';
    }

    // Score each language
    const scores = {};
    this.primaryLanguages.forEach(lang => {
      scores[lang] = 0;
      const pattern = this.languagePatterns[lang];
      if (pattern && pattern.test(text)) {
        scores[lang] += 10;
      }
    });

    // Find highest score
    let detected = 'sw';
    let maxScore = 0;
    
    Object.entries(scores).forEach(([lang, score]) => {
      if (score > maxScore) {
        maxScore = score;
        detected = lang;
      }
    });

    return detected;
  }

  normalize(text, language) {
    // Basic normalization - can be extended
    if (!text) return '';
    
    let normalized = text.trim();
    
    // Common Swahili abbreviations
    if (language === 'sw') {
      normalized = normalized
        .replace(/\blesh\b/g, 'leo')
        .replace(/\blaki\b/gi, 'laki')
        .replace(/\bmil\b/gi, 'milioni');
    }
    
    return normalized;
  }
}

export { LanguageDetector };
