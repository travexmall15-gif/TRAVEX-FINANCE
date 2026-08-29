/**
 * Q360 AI V2 — Activity Tracker
 */
class ActivityTracker {
  constructor() {
    this.activeRequests = new Map();
  }

  start(requestId, metadata) {
    this.activeRequests.set(requestId, {
      status: 'started',
      startTime: metadata.timestamp,
      events: [],
      ...metadata
    });
  }

  event(requestId, eventData) {
    const request = this.activeRequests.get(requestId);
    if (request) {
      request.events.push({
        timestamp: Date.now(),
        ...eventData
      });
    }
  }

  complete(requestId, metadata) {
    const request = this.activeRequests.get(requestId);
    if (request) {
      request.status = 'completed';
      request.endTime = Date.now();
      request.duration = metadata.duration;
      request.success = metadata.success;
    }
  }

  error(requestId, errorData) {
    const request = this.activeRequests.get(requestId);
    if (request) {
      request.status = 'error';
      request.error = errorData;
      request.endTime = Date.now();
    }
  }

  getHistory(requestId) {
    return this.activeRequests.get(requestId);
  }
}

export { ActivityTracker };
