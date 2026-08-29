/**
 * Q360 AI V2 — AI Gateway
 * 
 * Central entry point for all AI requests.
 */

import { SemanticTask } from '../semantic/task-model.js';
import { LanguageDetector } from '../language/detector.js';
import { ActivityTracker } from '../events/activity-tracker.js';
import { ToolExecutor } from '../tools/executor.js';
import { ResponseEngine } from '../response/engine.js';

class AIGateway {
  constructor(config = {}) {
    this.config = {
      maxRequestSize: config.maxRequestSize || 10000,
      timeout: config.timeout || 60000,
      ...config
    };

    this.languageDetector = new LanguageDetector();
    this.activityTracker = new ActivityTracker();
    this.toolExecutor = new ToolExecutor();
    this.responseEngine = new ResponseEngine();

    this.requestQueue = new Map();
  }

  async processRequest(request) {
    const requestId = `req-${Date.now()}`;
    const startTime = Date.now();

    try {
      // Validate request
      if (!request.message || request.message.trim().length === 0) {
        throw new Error('Empty message');
      }

      // Track activity start
      this.activityTracker.start(requestId, {
        type: 'ai_request',
        message: request.message.substring(0, 50)
      });

      // Detect language
      const language = this.languageDetector.detect(request.message);
      const normalizedMessage = this.languageDetector.normalize(request.message, language);

      this.activityTracker.step(requestId, 'Language detected', { language });

      // Create semantic task
      const task = new SemanticTask({
        requestId,
        message: normalizedMessage,
        language,
        context: request.context || [],
        conversationId: request.conversationId,
        userId: request.userId,
        attachments: request.attachments || []
      });

      this.activityTracker.step(requestId, 'Semantic task created');

      // Determine intent (simplified)
      const intent = this._detectIntent(normalizedMessage);
      task.setIntent(intent);

      this.activityTracker.step(requestId, 'Intent detected', { intent });

      // Execute tools if needed
      let toolResults = [];
      if (this._requiresToolExecution(intent)) {
        const toolId = this._getToolForIntent(intent);
        if (toolId) {
          const result = await this.toolExecutor.execute(toolId, {
            period: 'today',
            userId: request.userId || 'anonymous'
          });
          toolResults.push(result);
          task.addToolCall(toolId, {});
          
          this.activityTracker.step(requestId, 'Tool executed', { toolId });
        }
      }

      // Generate response
      const response = await this.responseEngine.generate(task, { toolResults });
      
      this.activityTracker.complete(requestId, { success: true });

      return {
        message: response.message,
        language: response.language,
        conversationId: request.conversationId || requestId,
        blocks: response.blocks || [],
        confidence: response.confidence
      };

    } catch (error) {
      console.error('AI Gateway error:', error);
      this.activityTracker.error(requestId, error);
      
      return {
        message: 'Samahani, nimekumbwa na tatizo. Tafadhali jaribu tena.',
        language: 'sw',
        conversationId: request.conversationId || requestId,
        error: error.message
      };
    }
  }

  _detectIntent(message) {
    const lower = message.toLowerCase();
    
    if (lower.includes('mauzo') || lower.includes('sales') || lower.includes('nimeuza')) {
      return 'sales_inquiry';
    }
    if (lower.includes('stoki') || lower.includes('stock') || lower.includes('bidhaa')) {
      return 'stock_inquiry';
    }
    if (lower.includes('faida') || lower.includes('profit') || lower.includes('mapato')) {
      return 'profit_inquiry';
    }
    if (lower.includes('habari') || lower.includes('hello') || lower.includes('hi')) {
      return 'greeting';
    }
    
    return 'general';
  }

  _requiresToolExecution(intent) {
    return ['sales_inquiry', 'stock_inquiry', 'profit_inquiry'].includes(intent);
  }

  _getToolForIntent(intent) {
    switch (intent) {
      case 'sales_inquiry':
        return 'getSalesSummary';
      case 'stock_inquiry':
        return 'getStockStatus';
      default:
        return null;
    }
  }
}

export { AIGateway };
