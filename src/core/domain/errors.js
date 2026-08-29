/**
 * Q360 AI V2 — Error Handling System
 * 
 * Centralized error classes and handling utilities for the Q360 Data Core.
 * Provides consistent error types across all domains.
 * 
 * @module Q360/ErrorHandling
 * @batch 3
 */

const { ErrorCodes } = require('./types.js');

// ═══════════════════════════════════════════════════════════
// BASE ERROR CLASS
// ═══════════════════════════════════════════════════════════

class Q360Error extends Error {
  /**
   * @param {string} code - Error code from ErrorCodes
   * @param {string} message - Human-readable message
   * @param {object|null} details - Additional context
   * @param {number} statusCode - HTTP status code
   */
  constructor(code, message, details = null, statusCode = 500) {
    super(message);
    this.name = 'Q360Error';
    this.code = code;
    this.details = details;
    this.statusCode = statusCode;
    this.timestamp = new Date().toISOString();
    
    // Capture stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, Q360Error);
    }
  }

  /**
   * Convert to serializable object (without stack in production)
   * @param {boolean} includeStack - Whether to include stack trace
   * @returns {object}
   */
  toJSON(includeStack = false) {
    const result = {
      code: this.code,
      message: this.message,
      timestamp: this.timestamp
    };
    
    if (this.details) {
      result.details = this.details;
    }
    
    if (includeStack && this.stack) {
      result.stack = this.stack;
    }
    
    return result;
  }
}

// ═══════════════════════════════════════════════════════════
// SPECIFIC ERROR TYPES
// ═══════════════════════════════════════════════════════════

class AuthenticationError extends Q360Error {
  constructor(message = 'Authentication required', details = null) {
    super(ErrorCodes.AUTHENTICATION_ERROR, message, details, 401);
    this.name = 'AuthenticationError';
  }
}

class AuthorizationError extends Q360Error {
  constructor(message = 'Access denied', details = null) {
    super(ErrorCodes.AUTHORIZATION_ERROR, message, details, 403);
    this.name = 'AuthorizationError';
  }
}

class ValidationError extends Q360Error {
  /**
   * @param {string} message
   * @param {object[]} fields - Array of field validation errors
   */
  constructor(message = 'Validation failed', fields = []) {
    super(ErrorCodes.VALIDATION_ERROR, message, { fields }, 400);
    this.name = 'ValidationError';
    this.fields = fields;
  }
}

class NotFoundError extends Q360Error {
  /**
   * @param {string} resource - Resource type not found
   * @param {string} id - ID that was not found
   */
  constructor(resource = 'Resource', id = null) {
    const message = id 
      ? `${resource} with ID ${id} not found`
      : `${resource} not found`;
    super(ErrorCodes.NOT_FOUND, message, { resource, id }, 404);
    this.name = 'NotFoundError';
  }
}

class ConflictError extends Q360Error {
  constructor(message = 'Resource conflict', details = null) {
    super(ErrorCodes.CONFLICT, message, details, 409);
    this.name = 'ConflictError';
  }
}

class RateLimitError extends Q360Error {
  /**
   * @param {number} retryAfter - Seconds until retry allowed
   */
  constructor(retryAfter = 60) {
    super(
      ErrorCodes.RATE_LIMITED,
      'Too many requests. Please try again later.',
      { retry_after: retryAfter },
      429
    );
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

class InternalError extends Q360Error {
  constructor(message = 'Internal server error', details = null) {
    super(ErrorCodes.INTERNAL_ERROR, message, details, 500);
    this.name = 'InternalError';
  }
}

class DependencyError extends Q360Error {
  constructor(message = 'External dependency failed', details = null) {
    super(ErrorCodes.DEPENDENCY_ERROR, message, details, 503);
    this.name = 'DependencyError';
  }
}

class ToolExecutionError extends Q360Error {
  /**
   * @param {string} toolId - Tool that failed
   * @param {string} message
   * @param {object} errorDetails
   */
  constructor(toolId, message, errorDetails = null) {
    super(
      ErrorCodes.TOOL_EXECUTION_ERROR,
      message,
      { tool_id: toolId, ...errorDetails },
      500
    );
    this.name = 'ToolExecutionError';
    this.toolId = toolId;
  }
}

class FileUploadError extends Q360Error {
  constructor(message = 'File upload failed', details = null) {
    super(ErrorCodes.FILE_UPLOAD_ERROR, message, details, 500);
    this.name = 'FileUploadError';
  }
}

// ═══════════════════════════════════════════════════════════
// ERROR HANDLER UTILITIES
// ═══════════════════════════════════════════════════════════

/**
 * Handle errors consistently across the application
 * @param {Error} error 
 * @param {object} context - Request/context info for logging
 * @returns {Q360Error}
 */
function handleError(error, context = {}) {
  // Log error for observability (in production, use proper logging service)
  console.error('[Q360 Error]', {
    name: error.name,
    code: error.code,
    message: error.message,
    timestamp: new Date().toISOString(),
    context
  });

  // If already a Q360Error, return as-is
  if (error instanceof Q360Error) {
    return error;
  }

  // Wrap unknown errors
  console.error('Wrapping unknown error:', error);
  return new InternalError(
    process.env.NODE_ENV === 'development' ? error.message : 'An unexpected error occurred',
    process.env.NODE_ENV === 'development' ? { original: error.message } : null
  );
}

/**
 * Create async handler wrapper that catches errors
 * @param {Function} fn - Async function to wrap
 * @returns {Function}
 */
function asyncHandler(fn) {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(handleError(error));
    }
  };
}

/**
 * Validate required fields in an object
 * @param {object} data 
 * @param {string[]} requiredFields 
 * @returns {void}
 * @throws {ValidationError}
 */
function validateRequired(data, requiredFields) {
  const missing = [];
  
  for (const field of requiredFields) {
    if (data[field] === undefined || data[field] === null || data[field] === '') {
      missing.push(field);
    }
  }
  
  if (missing.length > 0) {
    throw new ValidationError(
      `Missing required fields: ${missing.join(', ')}`,
      missing.map(f => ({ field: f, error: 'required' }))
    );
  }
}

/**
 * Validate field types
 * @param {object} data 
 * @param {object} schema - { fieldName: 'string'|'number'|'boolean'|'array'|'object' }
 * @returns {void}
 * @throws {ValidationError}
 */
function validateTypes(data, schema) {
  const errors = [];
  
  for (const [field, expectedType] of Object.entries(schema)) {
    if (data[field] === undefined || data[field] === null) {
      continue; // Skip optional fields
    }
    
    const actualType = Array.isArray(data[field]) ? 'array' : typeof data[field];
    
    if (actualType !== expectedType) {
      errors.push({
        field,
        error: `expected ${expectedType}, got ${actualType}`
      });
    }
  }
  
  if (errors.length > 0) {
    throw new ValidationError('Type validation failed', errors);
  }
}

// ═══════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════

module.exports = {
  // Base class
  Q360Error,
  
  // Specific error types
  AuthenticationError,
  AuthorizationError,
  ValidationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  InternalError,
  DependencyError,
  ToolExecutionError,
  FileUploadError,
  
  // Utilities
  handleError,
  asyncHandler,
  validateRequired,
  validateTypes,
  
  // Re-export error codes
  ErrorCodes
};
