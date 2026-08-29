/**
 * Q360 AI V2 — Workspace Controller
 * Connects the AI workspace UI to the Intelligence Core
 */

import { AIGateway } from '../../src/ai/gateway/ai-gateway.js';
import { ActivityTracker } from '../../src/ai/events/activity-tracker.js';

class WorkspaceController {
  constructor() {
    this.gateway = new AIGateway();
    this.activityTracker = new ActivityTracker();
    this.currentConversationId = null;
    this.messages = [];
    
    this.elements = {
      composer: document.querySelector('.composer-input'),
      sendBtn: document.querySelector('.composer-btn-primary'),
      voiceBtn: document.querySelector('.composer-btn[aria-label="Rekodi sauti"]'),
      messageList: document.querySelector('.message-list'),
      welcomeScreen: document.querySelector('.welcome-screen'),
      attachmentBtn: document.querySelector('.composer-btn[aria-label="Ongeza nyongeza"]')
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.loadCurrentConversation();
  }

  bindEvents() {
    // Send message
    this.elements.sendBtn.addEventListener('click', () => this.sendMessage());
    
    // Enter to send
    this.elements.composer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    // Auto-resize textarea
    this.elements.composer.addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 200) + 'px';
    });

    // Suggestion chips
    document.querySelectorAll('.suggestion-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const suggestion = chip.dataset.suggestion;
        if (suggestion) {
          this.elements.composer.value = suggestion;
          this.sendMessage();
        }
      });
    });

    // Voice button (placeholder - full implementation in voice-capability.js)
    if (this.elements.voiceBtn) {
      this.elements.voiceBtn.addEventListener('click', () => this.handleVoice());
    }
  }

  async sendMessage() {
    const message = this.elements.composer.value.trim();
    if (!message) return;

    // Hide welcome, show message list
    this.elements.welcomeScreen.hidden = true;
    this.elements.messageList.hidden = false;

    // Add user message
    this.addMessage('user', message);
    this.elements.composer.value = '';
    this.elements.composer.style.height = 'auto';

    // Show loading
    const loadingId = this.addLoadingMessage();

    try {
      // Process through AI Gateway
      const response = await this.gateway.processRequest({
        message: message,
        conversationId: this.currentConversationId,
        timestamp: Date.now()
      });

      // Remove loading
      this.removeMessage(loadingId);

      // Add assistant response
      this.addMessage('assistant', response.message || 'Nimeshindwa kusaidia.');
      
      // Update conversation ID if new
      if (response.conversationId) {
        this.currentConversationId = response.conversationId;
      }

    } catch (error) {
      console.error('AI Error:', error);
      this.removeMessage(loadingId);
      this.addMessage('assistant', 'Samahani, nimekumbwa na tatizo. Jaribu tena.');
    }
  }

  addMessage(role, content) {
    const id = `msg-${Date.now()}`;
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${role}`;
    messageEl.id = id;
    
    const timestamp = new Date().toLocaleTimeString('sw-TZ', { hour: '2-digit', minute: '2-digit' });
    
    messageEl.innerHTML = `
      <div class="message-content">
        <div class="message-role">${role === 'user' ? 'Wewe' : 'Q360 AI'}</div>
        <div class="message-text">${this.escapeHtml(content)}</div>
        <div class="message-meta">
          <span class="message-time">${timestamp}</span>
          ${role === 'assistant' ? '<button class="message-copy-btn" aria-label="Nakili"><i class="ti ti-copy"></i></button>' : ''}
        </div>
      </div>
    `;

    this.elements.messageList.appendChild(messageEl);
    this.scrollToBottom();

    // Bind copy button
    const copyBtn = messageEl.querySelector('.message-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(content);
        copyBtn.innerHTML = '<i class="ti ti-check"></i>';
        setTimeout(() => copyBtn.innerHTML = '<i class="ti ti-copy"></i>', 2000);
      });
    }

    this.messages.push({ id, role, content, timestamp });
    return id;
  }

  addLoadingMessage() {
    const id = `loading-${Date.now()}`;
    const loadingEl = document.createElement('div');
    loadingEl.className = 'message message-assistant message-loading';
    loadingEl.id = id;
    
    loadingEl.innerHTML = `
      <div class="message-content">
        <div class="message-role">Q360 AI</div>
        <div class="loading-indicator">
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
        </div>
      </div>
    `;

    this.elements.messageList.appendChild(loadingEl);
    this.scrollToBottom();
    return id;
  }

  removeMessage(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  scrollToBottom() {
    this.elements.messageList.scrollTop = this.elements.messageList.scrollHeight;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  }

  handleVoice() {
    // Placeholder for voice capability
    alert('Kipengele cha sauti kinatarajiwa. Tafadhali andika ujumbe wako.');
  }

  async loadCurrentConversation() {
    // Load from storage or start fresh
    const saved = localStorage.getItem('q360_current_conversation');
    if (saved) {
      try {
        const conv = JSON.parse(saved);
        this.currentConversationId = conv.id;
        this.messages = conv.messages || [];
        
        if (this.messages.length > 0) {
          this.elements.welcomeScreen.hidden = true;
          this.elements.messageList.hidden = false;
          
          this.messages.forEach(msg => {
            this.addMessage(msg.role, msg.content);
          });
        }
      } catch (e) {
        console.error('Failed to load conversation:', e);
      }
    }
  }

  saveConversation() {
    localStorage.setItem('q360_current_conversation', JSON.stringify({
      id: this.currentConversationId,
      messages: this.messages,
      updatedAt: Date.now()
    }));
  }

  newChat() {
    this.currentConversationId = null;
    this.messages = [];
    this.elements.messageList.innerHTML = '';
    this.elements.welcomeScreen.hidden = false;
    this.elements.messageList.hidden = true;
    this.saveConversation();
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new WorkspaceController());
} else {
  new WorkspaceController();
}

export { WorkspaceController };
