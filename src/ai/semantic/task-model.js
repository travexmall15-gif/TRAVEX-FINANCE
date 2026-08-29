/**
 * Q360 AI V2 — Semantic Task Model
 * 
 * Represents a semantic task for AI processing.
 */

class SemanticTask {
  constructor(config = {}) {
    this.id = config.requestId || this._generateId();
    this.message = config.message || '';
    this.language = config.language || 'sw';
    this.context = config.context || [];
    this.conversationId = config.conversationId;
    this.userId = config.userId;
    this.attachments = config.attachments || [];
    this.intent = null;
    this.entities = [];
    this.capability = null;
    this.toolCalls = [];
    this.status = 'pending'; // pending, processing, completed, failed
    this.createdAt = Date.now();
  }

  _generateId() {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  setIntent(intent) {
    this.intent = intent;
  }

  setEntities(entities) {
    this.entities = entities;
  }

  setCapability(capability) {
    this.capability = capability;
  }

  addToolCall(toolId, args) {
    this.toolCalls.push({
      toolId,
      args,
      timestamp: Date.now()
    });
  }

  setStatus(status) {
    this.status = status;
  }
}

export { SemanticTask };
