/**
 * Q360 AI V2 — Response Engine
 * 
 * Generates structured responses from tool results and model output.
 */

class ResponseEngine {
  constructor(config = {}) {
    this.config = config;
  }

  /**
   * Generate a response from task results
   */
  async generate(task, results) {
    const language = task.language || 'sw';
    
    // If we have tool results, use them directly for deterministic responses
    if (results.toolResults && results.toolResults.length > 0) {
      return this.generateFromTools(task, results.toolResults, language);
    }

    // Otherwise, use model output or fallback
    return this.generateFromModel(task, results.modelOutput, language);
  }

  generateFromTools(task, toolResults, language) {
    const firstResult = toolResults[0];
    
    if (!firstResult.success) {
      return {
        message: this.getErrorMessage(language, firstResult.error),
        language,
        confidence: 0.9
      };
    }

    // Format data-based response
    const data = firstResult.data;
    
    if (data.totalSales !== undefined) {
      const formatted = new Intl.NumberFormat('sw-TZ', {
        style: 'currency',
        currency: 'TZS'
      }).format(data.totalSales);
      
      return {
        message: `Mauzo yako ni ${formatted} kutoka kwa mauzo ${data.transactionCount}.`,
        language,
        data,
        confidence: 1.0,
        blocks: [
          { type: 'metric', label: 'Jumla Mauzo', value: formatted },
          { type: 'metric', label: 'Idadi Mauzo', value: data.transactionCount.toString() }
        ]
      };
    }

    return {
      message: 'Nimepata taarifa zako.',
      language,
      data,
      confidence: 0.95
    };
  }

  generateFromModel(task, modelOutput, language) {
    return {
      message: modelOutput || 'Samahani, sikuweza kusindika ombi lako.',
      language,
      confidence: 0.7
    };
  }

  getErrorMessage(language, error) {
    const messages = {
      sw: 'Samahani, nimeshindwa kupata taarifa hizo.',
      en: 'Sorry, I could not retrieve that information.',
      ar: 'عذراً، لم أتمكن من الحصول على تلك المعلومات.'
    };
    return messages[language] || messages.sw;
  }
}

export { ResponseEngine };
