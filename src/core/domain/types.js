/**
 * Q360 AI V2 — Domain Type Definitions
 * 
 * Centralized type contracts for the Q360 Data Core.
 * These types define the structure of all domain entities,
 * ensuring consistency across repositories, services, and tools.
 * 
 * @module Q360/DomainTypes
 * @batch 3
 */

// ═══════════════════════════════════════════════════════════
// IDENTITY DOMAIN
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} UserProfile
 * @property {string} id - UUID from auth.users
 * @property {string} email
 * @property {string} jina - Full name
 * @property {string|null} biashara - Business name
 * @property {string|null} mkoa - Region
 * @property {string|null} nchi - Country code (TZ, KE, etc.)
 * @property {string} lugha - Preferred language (sw, en, ar, fr, pt)
 * @property {string|null} personality - AI personality preference
 * @property {string|null} purpose - Use case (business, personal, both)
 * @property {string} plan - Subscription plan (free, starter, professional, enterprise)
 * @property {string|null} trial_start - ISO date
 * @property {number} trial_days - Remaining trial days
 * @property {string} created_at - ISO timestamp
 * @property {string} updated_at - ISO timestamp
 */

/**
 * @typedef {Object} BusinessMembership
 * @property {string} id
 * @property {string} user_id - FK to auth.users
 * @property {string} business_id - FK to businesses
 * @property {string} role - OWNER|ADMIN|MANAGER|STAFF|VIEWER
 * @property {string[]} permissions - Explicit permission strings
 * @property {string} invited_by - User who invited
 * @property {string} joined_at - ISO timestamp
 * @property {string|null} left_at - ISO timestamp if left
 */

/**
 * @typedef {Object} Business
 * @property {string} id
 * @property {string} owner_id - FK to auth.users
 * @property {string} name - Business name
 * @property {string|null} industry - Industry category
 * @property {string|null} currency - Default currency (TZS, USD, etc.)
 * @property {string} timezone - Default timezone
 * @property {boolean} active - Whether business is active
 * @property {string} created_at
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// BUSINESS DOMAIN — SALES
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Sale
 * @property {string} id
 * @property {string} user_id - Owner (for personal businesses)
 * @property {string|null} business_id - FK to businesses (for multi-user)
 * @property {string} tarehe - Sale date (ISO date or YYYY-MM-DD)
 * @property {string} bidhaa - Product name (legacy, prefer sale_items)
 * @property {number} kiasi - Quantity sold
 * @property {number} bei - Unit price
 * @property {number} jumla - Total amount (kiasi * bei)
 * @property {number|null} cost_price - Cost/buying price for profit calc
 * @property {string|null} customer_id - FK to customers
 * @property {boolean} paid - Payment status
 * @property {number|null} amount_paid - Amount paid if partial
 * @property {string|null} payment_method - cash, card, mobile, credit
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} SaleItem
 * @property {string} id
 * @property {string} sale_id - FK to sales
 * @property {string} product_id - FK to stock/products
 * @property {string} product_name - Denormalized for history
 * @property {number} quantity
 * @property {number} unit_price
 * @property {number} total
 * @property {number|null} cost_price - For profit calculation
 * @property {string} created_at
 */

// ═══════════════════════════════════════════════════════════
// BUSINESS DOMAIN — INVENTORY/STOCK
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} jina - Product name
 * @property {string|null} category - Product category
 * @property {string|null} sku - Stock keeping unit
 * @property {number} kiasi - Current quantity in stock
 * @property {number} bei_nunua - Buying/cost price
 * @property {number} bei_uza - Selling price
 * @property {number|null} min_stock - Minimum stock threshold
 * @property {number|null} max_stock - Maximum stock threshold
 * @property {string|null} supplier - Supplier info
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} StockMovement
 * @property {string} id
 * @property {string} product_id - FK to stock
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} movement_type - PURCHASE|SALE|ADJUSTMENT|RETURN|TRANSFER
 * @property {number} quantity_change - Positive (in) or negative (out)
 * @property {number} quantity_before - Stock before movement
 * @property {number} quantity_after - Stock after movement
 * @property {string|null} reference_type - sale, purchase, adjustment, etc.
 * @property {string|null} reference_id - ID of related record
 * @property {string|null} notes - Additional notes
 * @property {string} created_by - User who performed action
 * @property {string} created_at
 */

// ═══════════════════════════════════════════════════════════
// BUSINESS DOMAIN — DEBTS
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Debt
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} aina - Type: incoming (receivable) | outgoing (payable)
 * @property {string} jina - Debtor/creditor name
 * @property {number} kiasi - Total amount
 * @property {number} iliolipwa - Amount paid so far
 * @property {number} salio - Remaining balance (kiasi - iliolipwa)
 * @property {string} tarehe - Date created
 * @property {string|null} due_date - Due date for payment
 * @property {boolean} imekwisha - Fully paid flag
 * @property {string|null} customer_id - FK to customers if applicable
 * @property {string|null} sale_id - Related sale if credit sale
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} Customer
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} jina - Customer name
 * @property {string|null} simu - Phone number
 * @property {string|null} email
 * @property {string|null} location - Location/address
 * @property {number} total_purchases - Lifetime purchase value
 * @property {number} outstanding_debt - Current debt balance
 * @property {string} created_at
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// BUSINESS DOMAIN — EMPLOYEES & PAYROLL
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Employee
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} jina - Employee name
 * @property {string} nafasi - Position/role
 * @property {number} mahari - Monthly salary
 * @property {string|null} simu - Phone number
 * @property {string|null} email
 * @property {string|null} id_number - National ID
 * @property {string} hire_date - Employment start date
 * @property {string|null} termination_date - If terminated
 * @property {boolean} active - Currently employed
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} Payroll
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} mfanyakazi_id - FK to employees
 * @property {number} mwezi - Month (1-12)
 * @property {number} mwaka - Year
 * @property {number} msingi - Base salary
 * @property {number|null} bonuses - Bonuses/additions
 * @property {number|null} deductions - Deductions
 * @property {number} jumla - Net pay (msingi + bonuses - deductions)
 * @property {boolean} imelipwa - Paid status
 * @property {string|null} paid_at - Payment date
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} Attendance
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} mfanyakazi_id - FK to employees
 * @property {string} tarehe - Date (YYYY-MM-DD)
 * @property {string} hali - Status: present, absent, late, half_day, holiday
 * @property {number|null} muda - Hours worked
 * @property {string|null} notes
 * @property {string} created_at
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// PERSONAL FINANCE DOMAIN
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} PersonalTransaction
 * @property {string} id
 * @property {string} user_id
 * @property {string} aina - Type: income, expense, transfer, savings
 * @property {string} category - Category: food, transport, rent, salary, etc.
 * @property {number} kiasi - Amount
 * @property {string} maelezo - Description/notes
 * @property {string} tarehe - Transaction date
 * @property {string|null} payment_method - cash, card, mobile, bank
 * @property {string|null} receipt_url - Receipt file reference
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} FinancialGoal
 * @property {string} id
 * @property {string} user_id
 * @property {string} jina - Goal name
 * @property {string} aina - Type: emergency, vacation, asset, investment, debt_payoff
 * @property {number} target_amount - Target amount
 * @property {number} current_amount - Saved so far
 * @property {string|null} deadline - Target completion date
 * @property {string} priority - high, medium, low
 * @property {boolean} active - Goal is active
 * @property {string} created_at
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// PROJECTS DOMAIN
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string} jina - Project name
 * @property {string} maelezo - Description
 * @property {number|null} bajeti - Budget amount
 * @property {number} spent - Amount spent so far
 * @property {string} tarehe_mwanzo - Start date
 * @property {string} tarehe_mwisho - End/deadline date
 * @property {string} status - planned, active, on_hold, completed, cancelled
 * @property {number} progress - Progress percentage (0-100)
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} ProjectTask
 * @property {string} id
 * @property {string} user_id
 * @property {string} project_id - FK to projects
 * @property {string} jina - Task name
 * @property {string|null} maelezo - Description
 * @property {string} tarehe_mwisho - Deadline
 * @property {string} status - pending, in_progress, completed, blocked
 * @property {number} priority - 1 (low) to 5 (critical)
 * @property {string|null} assigned_to - User assigned
 * @property {number} estimated_hours - Estimated effort
 * @property {number|null} actual_hours - Actual time spent
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} ProjectExpense
 * @property {string} id
 * @property {string} user_id
 * @property {string} project_id - FK to projects
 * @property {string} category - Expense category
 * @property {number} kiasi - Amount
 * @property {string} maelezo - Description
 * @property {string} tarehe - Date incurred
 * @property {string|null} receipt_url - Receipt reference
 * @property {string} created_at
 */

// ═══════════════════════════════════════════════════════════
// AI DOMAIN — CONVERSATIONS & MESSAGES
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Conversation
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} title - Auto-generated or user-set title
 * @property {string} language - Primary language used
 * @property {string|null} context_json - Serialized conversation context
 * @property {boolean} archived - Whether conversation is archived
 * @property {string|null} archived_at
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} Message
 * @property {string} id
 * @property {string} conversation_id - FK to conversations
 * @property {string} user_id
 * @property {string} role - user, assistant, system, tool
 * @property {string} content - Message text/content
 * @property {object|null} metadata - Structured metadata
 * @property {string|null} tool_call_id - If tool response
 * @property {object|null} tool_call - If tool invocation request
 * @property {string[]} attachment_ids - References to files
 * @property {number} position - Order in conversation
 * @property {string} created_at
 */

/**
 * @typedef {Object} ConversationContext
 * @property {string} conversation_id
 * @property {string} user_id
 * @property {object|null} intent - Current detected intent
 * @property {object|null} entities - Extracted entities
 * @property {string|null} active_business_id - Current business context
 * @property {string|null} active_project_id - Current project context
 * @property {string|null} active_customer_id - Current customer context
 * @property {string} language - Current language
 * @property {string|null} task - Current task description
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// AI DOMAIN — MEMORY
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Memory
 * @property {string} id
 * @property {string} user_id
 * @property {string} type - temporary, session, conversation, preference, long_term
 * @property {string} key - Memory key/identifier
 * @property {object} value - Memory content (structured)
 * @property {string} source - chat, explicit_user_input, inferred, system
 * @property {number} confidence - Confidence score (0-1)
 * @property {string|null} conversation_id - Related conversation if applicable
 * @property {string|null} expires_at - Expiration for temporary memory
 * @property {boolean} active - Whether memory is active
 * @property {string} created_at
 * @property {string} updated_at
 */

// ═══════════════════════════════════════════════════════════
// AI DOMAIN — CAPABILITIES & TOOLS
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Capability
 * @property {string} id
 * @property {string} name - Unique identifier
 * @property {string} display_name - Human-readable name
 * @property {string} description - What this capability does
 * @property {string} version - Semantic version
 * @property {string} category - analytics, generation, action, retrieval
 * @property {string[]} required_permissions - Permissions needed
 * @property {boolean} requires_auth - Whether authentication required
 * @property {string} status - active, deprecated, experimental
 * @property {object|null} config_schema - Configuration schema
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} ToolDefinition
 * @property {string} id
 * @property {string} capability_id - FK to capabilities
 * @property {string} name - Tool identifier
 * @property {string} description - What this tool does
 * @property {string} version
 * @property {object} input_schema - JSON Schema for input validation
 * @property {object} output_schema - JSON Schema for output
 * @property {string[]} permissions - Required permissions
 * @property {string} risk_level - read, analyze, draft, execute_low, execute_high
 * @property {boolean} has_side_effects - Whether tool modifies data
 * @property {string} audit_policy - none, basic, detailed
 * @property {boolean} requires_confirmation - User confirmation needed
 * @property {string} status - active, deprecated
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} ToolExecution
 * @property {string} id
 * @property {string} tool_id
 * @property {string} request_id - Correlation ID
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {object} input - Input arguments
 * @property {object|null} output - Result data
 * @property {string} status - pending, running, completed, failed, cancelled
 * @property {object|null} error - Error details if failed
 * @property {number} duration_ms - Execution time
 * @property {string} started_at
 * @property {string|null} completed_at
 */

// ═══════════════════════════════════════════════════════════
// FILES DOMAIN
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} FileMetadata
 * @property {string} id
 * @property {string} user_id
 * @property {string|null} business_id
 * @property {string|null} project_id
 * @property {string} original_name - Original filename
 * @property {string} mime_type - MIME type
 * @property {number} size_bytes - File size
 * @property {string} storage_key - Storage bucket key/path
 * @property {string} upload_status - pending, uploading, completed, failed
 * @property {string|null} processing_status - pending, processing, completed, failed
 * @property {object|null} extraction_result - Extracted content/metadata
 * @property {string} uploaded_by
 * @property {string} created_at
 * @property {string|null} deleted_at
 */

// ═══════════════════════════════════════════════════════════
// AUDIT DOMAIN
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} AuditLog
 * @property {string} id
 * @property {string} actor_id - User who performed action
 * @property {string|null} business_id
 * @property {string} action - Action performed
 * @property {string} resource_type - Type of resource affected
 * @property {string|null} resource_id - ID of resource
 * @property {string} result - success, failure, denied
 * @property {object|null} metadata - Additional context
 * @property {string|null} request_id - Correlation ID
 * @property {string|null} tool_id - If tool execution
 * @property {string} risk_level - low, medium, high, critical
 * @property {string} ip_address
 * @property {string} user_agent
 * @property {string} created_at
 */

/**
 * @typedef {Object} AIActivityEvent
 * @property {string} id
 * @property {string} request_id - Correlation ID
 * @property {string} user_id
 * @property {string} conversation_id
 * @property {string} event_type - request_started, intent_detected, tool_started, tool_progress, tool_completed, analysis_started, analysis_completed, response_started, response_completed, confirmation_required, action_completed, error
 * @property {string} label - Human-readable label
 * @property {string} status - pending, running, completed, failed
 * @property {object|null} metadata - Event-specific data
 * @property {string} timestamp
 */

// ═══════════════════════════════════════════════════════════
// ERROR TYPES
// ═══════════════════════════════════════════════════════════

/**
 * @typedef {Object} Q360Error
 * @property {string} code - Error code (e.g., AUTH_ERROR, VALIDATION_ERROR)
 * @property {string} message - Human-readable message
 * @property {string|null} details - Additional details
 * @property {string|null} stack - Stack trace (server-side only)
 */

/**
 * @enum {string}
 */
const ErrorCodes = {
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  DEPENDENCY_ERROR: 'DEPENDENCY_ERROR',
  TOOL_EXECUTION_ERROR: 'TOOL_EXECUTION_ERROR',
  FILE_UPLOAD_ERROR: 'FILE_UPLOAD_ERROR'
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ErrorCodes };
}
