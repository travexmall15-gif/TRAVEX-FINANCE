/**
 * Q360 AI V2 — Capability Registry
 * 
 * Registers and resolves capabilities for semantic tasks.
 */

class CapabilityRegistry {
  constructor() {
    this.capabilities = new Map();
    this.registerDefaultCapabilities();
  }

  registerDefaultCapabilities() {
    this.register('general_conversation', {
      id: 'general_conversation',
      description: 'Handle general conversation without tool calls',
      requiresModel: true
    });

    this.register('sales_analysis', {
      id: 'sales_analysis',
      description: 'Analyze sales data',
      requiresTools: ['getSalesSummary'],
      requiresModel: false
    });

    this.register('stock_analysis', {
      id: 'stock_analysis',
      description: 'Analyze stock/inventory data',
      requiresTools: ['getStockStatus'],
      requiresModel: false
    });
  }

  register(id, capability) {
    this.capabilities.set(id, capability);
  }

  resolve(intent) {
    // Simple intent-to-capability mapping
    const intentLower = (intent || '').toLowerCase();
    
    if (intentLower.includes('mauzo') || intentLower.includes('sales')) {
      return this.capabilities.get('sales_analysis');
    }
    if (intentLower.includes('stoki') || intentLower.includes('stock')) {
      return this.capabilities.get('stock_analysis');
    }
    
    // Default to general conversation
    return this.capabilities.get('general_conversation');
  }
}

export { CapabilityRegistry };
