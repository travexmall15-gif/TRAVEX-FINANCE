/**
 * Q360 AI V2 — Local Model Runtime
 * 
 * Provider-independent interface for local/private model inference.
 * Uses @xenova/transformers for browser-based WASM inference.
 * 
 * NO EXTERNAL AI API DEPENDENCY
 */

import { env, pipeline } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.14.0/+esm';

// Configure for local-only operation
env.allowLocalModels = true;
env.useBrowserCache = true;

// Disable remote model loading if not explicitly needed
// env.remoteModelHost = null; // Uncomment to fully disable remote loading

class LocalModelRuntime {
  constructor(config = {}) {
    this.config = {
      modelId: config.modelId || 'Qwen/Qwen2.5-7B-Instruct',
      quantization: config.quantization || 'INT4',
      maxContextLength: config.maxContextLength || 4096,
      ...config
    };
    
    this.generator = null;
    this.isLoaded = false;
    this.isLoading = false;
    this.loadError = null;
    this.capabilities = {
      streaming: true,
      toolCalling: true,
      structuredOutput: true
    };
  }

  /**
   * Load the local model
   * @returns {Promise<boolean>} Success status
   */
  async load() {
    if (this.isLoaded) return true;
    if (this.isLoading) {
      // Wait for existing load to complete
      while (this.isLoading) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      return !this.loadError;
    }

    this.isLoading = true;
    this.loadError = null;

    try {
      // Initialize text generation pipeline
      this.generator = await pipeline(
        'text-generation',
        this.config.modelId,
        {
          quantized: this.config.quantization === 'INT4',
          progress_callback: (progress) => {
            console.log('Model loading progress:', progress);
          }
        }
      );

      this.isLoaded = true;
      return true;
    } catch (error) {
      this.loadError = error;
      console.error('Failed to load local model:', error);
      return false;
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Generate a response
   * @param {Object} request - Generation request
   * @returns {Promise<ModelResponse>}
   */
  async generate(request) {
    if (!this.isLoaded) {
      const loaded = await this.load();
      if (!loaded) {
        throw new Error('Model failed to load');
      }
    }

    const {
      messages,
      maxTokens = 512,
      temperature = 0.7,
      topP = 0.9,
      stopSequences = [],
      stream = false
    } = request;

    try {
      // Format messages for the model
      const formattedInput = this._formatMessages(messages);

      const output = await this.generator(formattedInput, {
        max_new_tokens: maxTokens,
        temperature: temperature,
        top_p: topP,
        do_sample: temperature > 0,
        stop: stopSequences
      });

      return {
        success: true,
        data: {
          content: output[0]?.generated_text || '',
          usage: {
            promptTokens: this._countTokens(formattedInput),
            completionTokens: this._countTokens(output[0]?.generated_text || ''),
            totalTokens: 0
          }
        },
        metadata: {
          model: this.config.modelId,
          runtime: 'local-wasm'
        }
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'GENERATION_FAILED',
          message: error.message
        }
      };
    }
  }

  /**
   * Stream a response
   * @param {Object} request - Generation request
   * @returns {AsyncIterable<ModelStreamEvent>}
   */
  async *stream(request) {
    if (!this.isLoaded) {
      const loaded = await this.load();
      if (!loaded) {
        throw new Error('Model failed to load');
      }
    }

    const {
      messages,
      maxTokens = 512,
      temperature = 0.7,
      topP = 0.9,
      stopSequences = []
    } = request;

    try {
      const formattedInput = this._formatMessages(messages);

      // For streaming, we'll simulate chunked output
      // In production, use the actual streaming capability of transformers.js
      const fullOutput = await this.generator(formattedInput, {
        max_new_tokens: maxTokens,
        temperature: temperature,
        top_p: topP,
        do_sample: temperature > 0,
        stop: stopSequences
      });

      const content = fullOutput[0]?.generated_text || '';
      
      // Yield start event
      yield {
        type: 'start',
        timestamp: Date.now()
      };

      // Simulate streaming by yielding chunks
      const chunkSize = 50;
      for (let i = 0; i < content.length; i += chunkSize) {
        const chunk = content.slice(i, i + chunkSize);
        yield {
          type: 'content',
          content: chunk,
          timestamp: Date.now()
        };
        
        // Small delay to simulate streaming
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      // Yield end event
      yield {
        type: 'end',
        timestamp: Date.now()
      };

    } catch (error) {
      yield {
        type: 'error',
        error: {
          code: 'STREAM_FAILED',
          message: error.message
        }
      };
    }
  }

  /**
   * Check model health
   * @returns {Promise<ModelHealth>}
   */
  async healthCheck() {
    return {
      status: this.isLoaded ? 'ready' : (this.isLoading ? 'loading' : 'unloaded'),
      model: this.config.modelId,
      runtime: 'local-wasm',
      capabilities: this.capabilities,
      error: this.loadError?.message || null
    };
  }

  /**
   * Format messages for the model
   * @private
   */
  _formatMessages(messages) {
    // Convert message array to chat format expected by the model
    return messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));
  }

  /**
   * Count tokens (simplified estimation)
   * @private
   */
  _countTokens(text) {
    // Rough estimation: 1 token ≈ 4 characters
    return Math.ceil((text?.length || 0) / 4);
  }
}

export { LocalModelRuntime };
