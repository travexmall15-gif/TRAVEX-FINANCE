/**
 * Q360 AI V2 — AI Gateway
 * 
 * Central entry point for all AI requests.
 * Handles authentication, validation, and routing to the Intelligence Core.
 */

import { SemanticTask } from '../semantic/task-model.js';
import { Orchestrator } from '../orchestration/orchestrator.js';
import { LocalModelRuntime } from '../runtime/local-model-runtime.js';
import { LanguageDetector } from '../language/detector.js';
import { ActivityTracker } from '../events/activity-tracker.js';

class AIGateway {
  constructor(config = {}) {
    this.config = {
      maxRequestSize: config.maxRequestSize || 10000,
      timeout: config.timeout || 60000,
      ...config
    };

    this.orchestrator = new Orchestrator();
    this.modelRuntime = new LocalModelRuntime();
    this.languageDetector = new LanguageDetector();
    this.activityTracker = new ActivityTracker();
    
    this.requestQueue = new Map();
  }

  /**
   * Process an AI request
   * @param {Object} request - The incoming request
   * @returns {Promise<AIResponse>}
   */
  async processRequest(request) {
    const requestId = this._generateRequestId();
    const startTime = Date.now();

    try {
      // Validate request
      this._validateRequest(request);

      // Track activity start
      this.activityTracker.start(requestId, {
        type: 'ai_request',
        message: request.message,
        timestamp: startTime
      });

      // Detect language
      const languageResult = await this.languageDetector.detect(request.message);
      
      this.activityTracker.event(requestId, {
        type: 'language_detected',
        language: languageResult.language,
        confidence: languageResult.confidence
      });

      // Create semantic task through orchestrator
      const semanticTask = await this.orchestrator.process({
        requestId,
        message: request.message,
        language: languageResult,
        context: request.context,
        conversationId: request.conversationId,
        userId: request.userId, // Resolved server-side, not trusted from client
        attachments: request.attachments
      });

      // Execute the task
      const result = await this.orchestrator.execute(semanticTask);

      // Track completion
      this.activityTracker.complete(requestId, {
        duration: Date.now() - startTime,
        success: true
      });

      return {
        success: true,
        data: result,
        metadata: {
          requestId,
          duration: Date.now() - startTime,
          language: languageResult.language
        }
      };

    } catch (error) {
      this.activityTracker.error(requestId, {
        error: error.message,
        code: error.code || 'GATEWAY_ERROR'
      });

      return {
        success: false,
        error: {
          code: error.code || 'GATEWAY_ERROR',
          message: this._getSafeErrorMessage(error)
        },
        metadata: {
          requestId,
          duration: Date.now() - startTime
        }
      };
    }
  }

  /**
   * Stream an AI response
   * @param {Object} request - The incoming request
   * @returns {AsyncIterable}
   */
  async *streamRequest(request) {
    const requestId = this._generateRequestId();
    
    try {
      this._validateRequest(request);

      const languageResult = await this.languageDetector.detect(request.message);

      const semanticTask = await this.orchestrator.process({
        requestId,
        message: request.message,
        language: languageResult,
        context: request.context,
        conversationId: request.conversationId,
        userId: request.userId,
        attachments: request.attachments
      });

      // Stream the execution
      for await (const chunk of this.orchestrator.executeStream(semanticTask)) {
        yield {
          ...chunk,
          metadata: {
            requestId,
            timestamp: Date.now()
          }
        };
      }

    } catch (error) {
      yield {
        type: 'error',
        error: {
          code: error.code || 'STREAM_ERROR',
          message: this._getSafeErrorMessage(error)
        },
        metadata: {
          requestId,
          timestamp: Date.now()
        }
      };
    }
  }

  /**
   * Validate incoming request
   * @private
   */
  _validateRequest(request) {
    if (!request.message) {
      throw new Error('Message is required');
    }

    if (request.message.length > this.config.maxRequestSize) {
      throw new Error(`Message exceeds maximum size of ${this.config.maxRequestSize} characters`);
    }

    // Validate attachments if present
    if (request.attachments && !Array.isArray(request.attachments)) {
      throw new Error('Attachments must be an array');
    }

    // Validate conversation ID format if present
    if (request.conversationId && typeof request.conversationId !== 'string') {
      throw new Error('Invalid conversation ID');
    }
  }

  /**
   * Generate unique request ID
   * @private
   */
  _generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Get safe error message for users
   * @private
   */
  _getSafeErrorMessage(error) {
    // Don't expose internal errors to users
    if (error.code === 'VALIDATION_ERROR') {
      return error.message;
    }
    
    return 'An error occurred while processing your request. Please try again.';
  }
}

export { AIGateway };
