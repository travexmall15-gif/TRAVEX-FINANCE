/**
 * Q360 AI V2 — Semantic Task Model
 */
class SemanticTask {
  constructor(config) {
    this.requestId = config.requestId;
    this.message = config.message;
    this.language = config.language;
    this.context = config.context || null;
    this.conversationId = config.conversationId;
    this.userId = config.userId;
    this.attachments = config.attachments || [];
    
    // To be populated by analysis
    this.intent = null;
    this.entities = {};
    this.clarificationRequired = false;
    this.clarificationQuestion = null;
  }
}

export { SemanticTask };
