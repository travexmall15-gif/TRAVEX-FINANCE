/**
 * Q360 AI V2 — Orchestrator
 * 
 * Central execution orchestrator for semantic tasks.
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

  async execute(task) {
    this.executionStates.set(task.id, {
      status: 'executing',
      steps: [],
      startTime: Date.now()
    });

    try {
      // Resolve capability
      const capability = this.capabilityRegistry.resolve(task.intent);
      task.setCapability(capability);

      // Execute tools if needed
      let toolResults = [];
      if (capability.requiresTools) {
        for (const toolId of capability.requiresTools) {
          const result = await this.toolExecutor.execute(toolId, {
            task,
            userId: task.userId
          });
          toolResults.push(result);
          task.addToolCall(toolId, {});
        }
      }

      // Generate response
      const response = await this.responseEngine.generate(task, { toolResults });

      this.executionStates.get(task.id).status = 'completed';
      
      return response;
    } catch (error) {
      this.executionStates.get(task.id).status = 'failed';
      this.executionStates.get(task.id).error = error;
      throw error;
    }
  }

  async _analyzeTask(task) {
    // Simple intent detection based on keywords
    const lower = task.message.toLowerCase();
    
    if (lower.includes('mauzo') || lower.includes('sales')) {
      task.setIntent('sales_inquiry');
    } else if (lower.includes('stoki') || lower.includes('stock')) {
      task.setIntent('stock_inquiry');
    } else if (lower.includes('habari') || lower.includes('hello')) {
      task.setIntent('greeting');
    } else {
      task.setIntent('general');
    }
  }
}

export { Orchestrator };
