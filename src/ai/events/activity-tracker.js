/**
 * Q360 AI V2 — Activity Tracker
 * 
 * Tracks and emits activity events for the AI workspace.
 */

class ActivityTracker {
  constructor() {
    this.activeRequests = new Map();
    this.listeners = new Set();
  }

  start(requestId, context) {
    const event = {
      id: requestId,
      type: 'start',
      timestamp: Date.now(),
      ...context
    };

    this.activeRequests.set(requestId, {
      startTime: Date.now(),
      status: 'processing',
      steps: []
    });

    this.emit(event);
  }

  step(requestId, stepName, details = {}) {
    const request = this.activeRequests.get(requestId);
    if (!request) return;

    const step = {
      name: stepName,
      timestamp: Date.now(),
      duration: Date.now() - request.startTime,
      ...details
    };

    request.steps.push(step);
    
    this.emit({
      id: requestId,
      type: 'step',
      step,
      timestamp: Date.now()
    });
  }

  complete(requestId, result) {
    const request = this.activeRequests.get(requestId);
    if (!request) return;

    request.status = 'completed';
    request.endTime = Date.now();
    request.result = result;

    this.emit({
      id: requestId,
      type: 'complete',
      duration: request.endTime - request.startTime,
      timestamp: Date.now()
    });

    this.activeRequests.delete(requestId);
  }

  error(requestId, error) {
    const request = this.activeRequests.get(requestId);
    if (!request) return;

    request.status = 'failed';
    request.error = error;
    request.endTime = Date.now();

    this.emit({
      id: requestId,
      type: 'error',
      error: {
        message: error.message || 'Unknown error',
        code: error.code
      },
      timestamp: Date.now()
    });

    this.activeRequests.delete(requestId);
  }

  on(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(event) {
    this.listeners.forEach(listener => {
      try {
        listener(event);
      } catch (e) {
        console.error('Activity listener error:', e);
      }
    });
  }
}

export { ActivityTracker };
