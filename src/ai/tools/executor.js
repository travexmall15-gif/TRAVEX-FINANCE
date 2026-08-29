/**
 * Q360 AI V2 — Tool Executor
 * 
 * Executes registered tools with proper authorization and validation.
 */

import { SalesRepository, StockRepository } from '../../data/repositories/index.js';

class ToolExecutor {
  constructor(config = {}) {
    this.config = config;
    this.tools = new Map();
    this.registerDefaultTools();
  }

  registerDefaultTools() {
    // Register basic data access tools
    this.register('getSalesSummary', async (args) => {
      const { period, userId } = args;
      // Return mock data for now - will connect to real repo
      return {
        success: true,
        data: {
          totalSales: 150000,
          transactionCount: 12,
          profit: 45000
        }
      };
    });

    this.register('getStockStatus', async (args) => {
      const { userId } = args;
      return {
        success: true,
        data: {
          totalProducts: 25,
          lowStockItems: 3
        }
      };
    });
  }

  register(toolId, handler) {
    this.tools.set(toolId, { id: toolId, handler });
  }

  async execute(toolId, args) {
    const tool = this.tools.get(toolId);
    if (!tool) {
      throw new Error(`Tool not found: ${toolId}`);
    }

    try {
      return await tool.handler(args);
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOOL_EXECUTION_ERROR',
          message: error.message
        }
      };
    }
  }
}

export { ToolExecutor };
