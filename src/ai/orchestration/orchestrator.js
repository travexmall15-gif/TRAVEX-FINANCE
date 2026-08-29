/**
 * Q360 AI V2 — Orchestrator
 * 
 * Central execution orchestrator for semantic tasks.
 * Determines capabilities, selects tools, manages execution flow.
 */

import { SemanticTask } from '../semantic/task-model.js';
import { CapabilityRegistry } from '../capabilities/registry.js';
import { ToolExecutor } from '../tools/executor.js';
import { ResponseEngine } from '../response/engine.js';

class Orchestrator {
  constructor(config = {}) {
    this.config = {
      maxSteps: config.maxSteps || 10,
      maxToolCalls: config.maxToolCalls || 5,
      timeout: config.timeout || 30000,
      ...config
    };

    this.capabilityRegistry = new CapabilityRegistry();
    this.toolExecutor = new ToolExecutor();
    this.responseEngine = new ResponseEngine();
    
    this.executionStates = new Map();
  }

  /**
   * Process input into a semantic task
   */
  async process(input) {
    const task = new SemanticTask({
      requestId: input.requestId,
      message: input.message,
      language: input.language,
      context: input.context,
      conversationId: input.conversationId,
      userId: input.userId,
      attachments: input.attachments
    });

    // Analyze intent and entities (simplified for now)
    await this._analyzeTask(task);

    return task;
  }

  /**
   * Execute a semantic task
   */
  async execute(task) {
    const state = {
      taskId: task.requestId,
      status: 'UNDERSTANDING',
      steps: [],
      toolCalls: [],
      results: [],
      startTime: Date.now()
    };

    this.executionStates.set(task.requestId, state);

    try {
      // Check if clarification is needed
      if (task.clarificationRequired) {
        state.status = 'WAITING_FOR_CLARIFICATION';
        return this._buildClarificationResponse(task);
      }

      // Determine required capability
      state.status = 'PLANNING';
      const capability = await this.capabilityRegistry.resolve(task.intent);
      
      if (!capability) {
        // Fall back to general conversation
        return await this._handleGeneralConversation(task);
      }

      // Select and execute tools
      state.status = 'EXECUTING';
      const tools = capability.getTools(task);
      
      for (const tool of tools.slice(0, this.config.maxToolCalls)) {
        const result = await this.toolExecutor.execute(tool, {
          userId: task.userId,
          requestId: task.requestId
        });
        
        state.results.push(result);
        state.toolCalls.push(tool);
      }

      // Generate response
      state.status = 'RESPONDING';
      const response = await this.responseEngine.generate({
        task,
        results: state.results,
        language: task.language?.language || 'sw'
      });

      state.status = 'COMPLETED';
      return response;

    } catch (error) {
      state.status = 'FAILED';
      state.error = error.message;
      throw error;
    } finally {
      this.executionStates.delete(task.requestId);
    }
  }

  /**
   * Stream task execution
   */
  async *executeStream(task) {
    const state = {
      taskId: task.requestId,
      status: 'STARTED',
      startTime: Date.now()
    };

    yield {
      type: 'status',
      status: 'UNDERSTANDING',
      timestamp: Date.now()
    };

    try {
      // Analyze task
      await this._analyzeTask(task);
      
      yield {
        type: 'status',
        status: 'PLANNING',
        intent: task.intent,
        timestamp: Date.now()
      };

      // Check clarification
      if (task.clarificationRequired) {
        yield {
          type: 'clarification',
          question: task.clarificationQuestion,
          timestamp: Date.now()
        };
        return;
      }

      // Resolve capability
      const capability = await this.capabilityRegistry.resolve(task.intent);
      
      if (!capability) {
        yield {
          type: 'status',
          status: 'GENERAL_CONVERSATION',
          timestamp: Date.now()
        };
        
        const response = await this._handleGeneralConversation(task);
        yield {
          type: 'response',
          data: response,
          timestamp: Date.now()
        };
        return;
      }

      // Execute tools
      const tools = capability.getTools(task);
      
      for (const tool of tools.slice(0, this.config.maxToolCalls)) {
        yield {
          type: 'tool_start',
          toolId: tool.id,
          timestamp: Date.now()
        };

        const result = await this.toolExecutor.execute(tool, {
          userId: task.userId,
          requestId: task.requestId
        });

        yield {
          type: 'tool_complete',
          toolId: tool.id,
          success: result.success,
          timestamp: Date.now()
        };

        if (result.success) {
          yield {
            type: 'data',
            data: result.data,
            timestamp: Date.now()
          };
        }
      }

      // Generate and stream response
      yield {
        type: 'status',
        status: 'RESPONDING',
        timestamp: Date.now()
      };

      for await (const chunk of this.responseEngine.stream({
        task,
        results: state.results || [],
        language: task.language?.language || 'sw'
      })) {
        yield chunk;
      }

      yield {
        type: 'complete',
        timestamp: Date.now()
      };

    } catch (error) {
      yield {
        type: 'error',
        error: error.message,
        timestamp: Date.now()
      };
    }
  }

  /**
   * Analyze task intent and entities
   * @private
   */
  async _analyzeTask(task) {
    // Simplified intent detection
    const message = task.message.toLowerCase();
    
    if (message.includes('sales') || message.includes('mauzo') || message.includes('revenue')) {
      task.intent = 'SALES_QUERY';
    } else if (message.includes('stock') || message.includes('inventory') || message.includes('stoki')) {
      task.intent = 'STOCK_QUERY';
    } else if (message.includes('profit') || message.includes('faida')) {
      task.intent = 'PROFIT_ANALYSIS';
    } else if (message.includes('expense') || message.includes('gharama')) {
      task.intent = 'EXPENSE_QUERY';
    } else if (message.includes('project') || message.includes('mradi')) {
      task.intent = 'PROJECT_QUERY';
    } else if (message.includes('employee') || message.includes('mwajiriwa')) {
      task.intent = 'EMPLOYEE_QUERY';
    } else if (message.includes('debt') || message.includes('deni')) {
      task.intent = 'DEBT_QUERY';
    } else {
      task.intent = 'GENERAL';
    }

    // Extract basic entities
    task.entities = {
      timePeriod: this._extractTimePeriod(task.message),
      amounts: this._extractAmounts(task.message),
      references: []
    };
  }

  /**
   * Extract time period from message
   * @private
   */
  _extractTimePeriod(message) {
    const lower = message.toLowerCase();
    
    if (lower.includes('today') || lower.includes('leo')) return 'today';
    if (lower.includes('yesterday') || lower.includes('jana')) return 'yesterday';
    if (lower.includes('week') || lower.includes('wiki')) return 'week';
    if (lower.includes('month') || lower.includes('mwezi')) return 'month';
    if (lower.includes('year') || lower.includes('mwaka')) return 'year';
    
    return null;
  }

  /**
   * Extract amounts from message
   * @private
   */
  _extractAmounts(message) {
    // Simple regex for currency amounts
    const pattern = /(\d+(?:,\d{3})*(?:\.\d{2})?)/g;
    const matches = message.match(pattern);
    return matches ? matches.map(m => parseFloat(m.replace(/,/g, ''))) : [];
  }

  /**
   * Handle general conversation
   * @private
   */
  async _handleGeneralConversation(task) {
    return {
      message: this._generateGeneralResponse(task.message),
      language: task.language?.language || 'sw',
      intent: 'GENERAL',
      confidence: 0.8
    };
  }

  /**
   * Build clarification response
   * @private
   */
  _buildClarificationResponse(task) {
    return {
      message: task.clarificationQuestion || 'Could you please clarify?',
      language: task.language?.language || 'sw',
      clarificationRequired: true,
      intent: task.intent
    };
  }

  /**
   * Generate general conversation response
   * @private
   */
  _generateGeneralResponse(message) {
    // Basic greeting/response logic
    const lower = message.toLowerCase();
    
    if (lower.includes('habari') || lower.includes('hello') || lower.includes('hi')) {
      return 'Habari! Ninaweza kukusaidiaje leo?';
    }
    if (lower.includes('asante') || lower.includes('thanks')) {
      return 'Karibu! Je, kuna kitu kingine unachohitaji?';
    }
    
    return 'Nimesikia ombi lako. Ninaweza kukusaidia na biashara yako, fedha, au miradi. Ungependa kuuliza nini hasa?';
  }
}

export { Orchestrator };
