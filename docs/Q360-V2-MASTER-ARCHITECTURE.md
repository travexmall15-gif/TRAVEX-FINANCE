# Q360 AI V2 — MASTER ARCHITECTURE

**Version:** 2.0  
**Date:** 2025-01-XX  
**Status:** Authoritative Technical Blueprint  
**Classification:** Batch 1 Deliverable

---

## 1. EXECUTIVE SUMMARY

### 1.1 Vision

Q360 AI V2 transforms from a collection of business-management pages into an **AI-first Business + Personal Intelligence Operating System**.

**Core Philosophy:**
```
DATA → UNDERSTANDING → INTELLIGENCE → INSIGHT → RECOMMENDATION → ACTION
```

### 1.2 What Q360 AI V2 Is

- **AI-first workspace** where conversation is the primary interface
- **Unified data platform** connecting personal finance, business operations, and projects
- **Intelligent assistant** that understands context, remembers preferences, and takes action
- **Privacy-first system** where users control their data and AI permissions
- **Provider-independent architecture** designed for local/private model deployment
- **Multilingual platform** supporting 5 primary languages + arbitrary input detection

### 1.3 What Q360 AI V2 Is NOT

- ❌ A chatbot wrapper around a CRUD application
- ❌ Dependent on external AI providers (OpenAI, Anthropic, etc.)
- ❌ A subscription-gated product during launch period
- ❌ An emoji-decorated UI
- ❌ A hardcoded Q&A system
- ❌ A fake intelligence layer with static responses

### 1.4 Key Architectural Principles

| Principle | Description |
|-----------|-------------|
| **Modular** | Each component has single responsibility, clear interfaces |
| **Testable** | Every module can be unit tested in isolation |
| **Typed** | Strong typing where possible (TypeScript adoption planned) |
| **Secure** | Zero-trust architecture, never trust client-supplied identity |
| **Observable** | Structured logging, tracing, metrics built-in |
| **Extensible** | New tools, models, integrations without rewriting core |
| **Provider-independent** | Model runtime abstraction enables local/private deployment |
| **Local-first** | Optimized for offline operation, sync when connected |
| **Privacy-first** | User controls all data access, memory, and permissions |
| **Data-aware** | AI operates on structured data, not scraped HTML |
| **Tool-driven** | Actions through validated tool calls, not arbitrary code |
| **Context-aware** | Conversations understand user, business, and temporal context |
| **Multilingual** | Five primary UI languages + arbitrary input understanding |
| **Responsive** | Mobile-first design, not compressed desktop |

---

## 2. CURRENT ARCHITECTURE (V1)

### 2.1 High-Level Overview

```
┌─────────────────────────────────────────────────────────┐
│                    BROWSER (Client)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ ai.html  │  │dashboard │  │ mauzo    │  │ ... 16   │ │
│  │          │  │.html     │  │ .html    │  │ more     │ │
│  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘ │
│        │             │             │             │      │
│        └─────────────┴─────────────┴─────────────┘      │
│                          │                               │
│                   shared.css                             │
│                   shared.js                              │
│                   supabase.js                            │
│                   dev-config.js                          │
└──────────────────────────┬──────────────────────────────┘
                           │
              ┌────────────┴────────────┐
              │                         │
       ┌──────▼──────┐          ┌──────▼──────┐
       │   /api/     │          │   Supabase  │
       │   chat.js   │          │  PostgreSQL │
       │   (Anthropic)          │  + Auth     │
       └─────────────┘          └─────────────┘
```

### 2.2 Current Limitations

| Issue | Impact | Severity |
|-------|--------|----------|
| Monolithic HTML pages | Code duplication, hard to maintain | HIGH |
| No component system | Repeated UI patterns | HIGH |
| Scattered state management | Inconsistent UX, bugs | MEDIUM |
| Hardcoded AI provider | Vendor lock-in risk | MEDIUM |
| Exposed credentials | Security vulnerability | CRITICAL |
| Dev mode bypasses security | Production risk | CRITICAL |
| Limited language support | Market limitation | MEDIUM |
| No dark theme | Accessibility gap | LOW |
| Poor mobile UX | User experience issue | MEDIUM |
| No testing | Regression risk | HIGH |

---

## 3. TARGET ARCHITECTURE (V2)

### 3.1 Conceptual Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Q360 APPLICATION                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  Q360 AI GATEWAY                       │  │
│  │  (Entry point for all AI interactions)                │  │
│  └─────────────────────┬─────────────────────────────────┘  │
│                        │                                     │
│  ┌─────────────────────▼─────────────────────────────────┐  │
│  │              Q360 INTELLIGENCE CORE                    │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │  │
│  │  │ Language │ │ Context  │ │ Memory   │ │Knowledge │ │  │
│  │  │ Engine   │ │ Engine   │ │ Engine   │ │ Engine   │ │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │  │
│  │  │ Intent   │ │ Entity   │ │Reasoning │ │Analytics │ │  │
│  │  │ Engine   │ │ Engine   │ │ Engine   │ │ Engine   │ │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │  │
│  │  │Forecasting│ │Recommend │ │Capability│ │ Tool     │ │  │
│  │  │ Engine   │ │ Engine   │ │ Registry │ │ Registry │ │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │  │
│  │  │ Action   │ │ File     │ │ Web      │ │Integration│ │  │
│  │  │ Engine   │ │Intelligence│ │Research │ │ Engine   │ │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │  │
│  │  ┌──────────┐ ┌──────────┐                            │  │
│  │  │Response  │ │Evaluation│                            │  │
│  │  │ Engine   │ │ System   │                            │  │
│  │  └──────────┘ └──────────┘                            │  │
│  └─────────────────────┬─────────────────────────────────┘  │
│                        │                                     │
│  ┌─────────────────────▼─────────────────────────────────┐  │
│  │              MODEL RUNTIME ABSTRACTION                 │  │
│  │  • generate()                                          │  │
│  │  • stream()                                            │  │
│  │  • embed()                                             │  │
│  │  • healthCheck()                                       │  │
│  └─────────────────────┬─────────────────────────────────┘  │
│                        │                                     │
│         Future: Local/Private Model Runtime                  │
└────────────────────────┬─────────────────────────────────────┘
                         │
    ┌────────────────────┼────────────────────┐
    │                    │                    │
┌───▼────┐      ┌───────▼───────┐     ┌──────▼──────┐
│ Q360   │      │   External    │     │   Storage   │
│ Data   │      │  Integrations │     │   (Files)   │
│ Core   │      │               │     │             │
│        │      │ • Instagram   │     │ • Uploads   │
│ •Personal       │ • TikTok    │     │ • Generated │
│ •Business       │ • X/Twitter │     │ • Cache     │
│ •Projects       │ • WhatsApp  │     │             │
│ •Reports        │ • More...   │     │             │
└────────┘      └───────────────┘     └─────────────┘
```

### 3.2 System Components

#### 3.2.1 Q360 AI Gateway

**Purpose:** Single entry point for all AI interactions

**Responsibilities:**
- Request validation and authentication
- Rate limiting and quota enforcement
- Request routing to appropriate engine
- Response formatting and streaming
- Error handling and fallback
- Audit logging

**Interface:**
```typescript
interface AIGateway {
  process(request: AIRequest): Promise<AIResponse>;
  stream(request: AIRequest): AsyncStream<AIEvent>;
}
```

#### 3.2.2 Intelligence Core Engines

**Language Intelligence Engine**
- Detects input language
- Normalizes text (spelling, slang, abbreviations)
- Handles mixed-language input
- Manages RTL layouts for Arabic
- Routes to appropriate response language

**Context Engine**
- Builds conversation context
- Retrieves user profile
- Loads business data summaries
- Fetches relevant project state
- Applies temporal context (today, this month, etc.)

**Memory Engine**
- Extracts facts from conversations
- Validates memory candidates
- Stores with metadata (source, timestamp, confidence)
- Retrieves relevant memories
- Manages retention and deletion
- Respects privacy settings

**Knowledge Engine**
- Static Q360 concepts
- Business rules and workflows
- Product definitions
- Feature behavior documentation
- Policies and guidelines

**Intent Engine**
- Classifies user intent
- Maps to capabilities
- Handles ambiguous requests
- Supports follow-up clarification
- Multi-intent detection

**Entity Engine**
- Extracts entities (dates, amounts, products, people)
- Resolves references ("that product", "last month")
- Handles numeric expressions
- Manages entity linking

**Reasoning Engine**
- Selects reasoning strategy based on request
- Orchestrates multiple engines
- Combines data sources
- Handles uncertainty
- Generates explanations

**Analytics Engine**
- Performs calculations on structured data
- Trend analysis
- Comparisons (period over period)
- Aggregations
- Statistical summaries

**Forecasting Engine**
- Time-series projections
- Scenario modeling
- Confidence intervals
- Assumption tracking

**Recommendation Engine**
- Generates actionable insights
- Prioritizes recommendations
- Explains reasoning
- Tracks recommendation outcomes

**Capability Registry**
- Catalog of what Q360 can do
- Maps intents to capabilities
- Manages capability versions
- Handles capability dependencies

**Tool Registry**
- Registered tools with schemas
- Input/output validation
- Authorization requirements
- Risk classification
- Audit requirements

**Action Engine**
- Executes tool calls
- Manages confirmation flows
- Handles side effects
- Rolls back on failure
- Logs actions

**File Intelligence**
- File upload handling
- Format detection
- Content extraction (PDF, DOCX, XLSX, PPTX)
- File understanding
- Indexing for retrieval
- Secure storage

**Web Research Engine**
- Determines when external info needed
- Query formulation
- Source retrieval
- Source ranking
- Content extraction
- Citation management
- Freshness tracking

**Integration Engine**
- OAuth flows
- Token management
- API synchronization
- Normalized data models
- Sync state tracking
- Disconnect handling

**Response Engine**
- Formats responses
- Applies language preferences
- Enforces response policies
- Adds citations
- Includes activity traces
- Generates structured outputs (tables, charts)

**Evaluation System**
- Response quality scoring
- Fact-checking against data
- Hallucination detection
- User feedback collection
- Continuous improvement

#### 3.2.3 Model Runtime Abstraction

**Purpose:** Decouple intelligence core from specific AI providers

**Interface:**
```typescript
interface ModelRuntime {
  // Text generation
  generate(prompt: Message[]): Promise<GenerationResult>;
  
  // Streaming generation
  stream(prompt: Message[]): AsyncStream<Chunk>;
  
  // Embeddings
  embed(text: string): Promise<number[]>;
  
  // Health check
  healthCheck(): Promise<HealthStatus>;
  
  // Metadata
  getModelInfo(): ModelInfo;
}
```

**Future Implementations:**
- `LocalModelRuntime` — On-device inference
- `PrivateModelRuntime` — Self-hosted server
- `CloudModelRuntime` — External providers (optional)

### 3.3 Data Flow

#### 3.3.1 Conversation Flow

```
USER MESSAGE
    ↓
┌─────────────────┐
│  AI Gateway     │ ← Authentication & Authorization
└────────┬────────┘
         ↓
┌─────────────────┐
│ Language        │ ← Detect language, normalize
│ Intelligence    │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Context Engine  │ ← Load user, business, temporal context
└────────┬────────┘
         ↓
┌─────────────────┐
│ Memory Engine   │ ← Retrieve relevant memories
└────────┬────────┘
         ↓
┌─────────────────┐
│ Intent Engine   │ ← Classify intent
│ Entity Engine   │ ← Extract entities
└────────┬────────┘
         ↓
┌─────────────────┐
│ Orchestration   │ ← Select reasoning strategy
│ Reasoning       │
└────────┬────────┘
         ↓
    ┌────┴────┐
    ↓         ↓
┌────────┐  ┌────────┐
│ Tools  │  │ Data   │
│ (if    │  │ Core   │
│ needed)│  │        │
└───┬────┘  └────┬───┘
    │            │
    └─────┬──────┘
          ↓
┌─────────────────┐
│ Analytics       │ ← Calculations, trends
└────────┬────────┘
         ↓
┌─────────────────┐
│ Response        │ ← Format, apply policies
│ Policy          │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Model Runtime   │ ← Generate response
└────────┬────────┘
         ↓
┌─────────────────┐
│ Response        │ ← Add citations, traces
│ Engine          │
└────────┬────────┘
         ↓
      USER
```

#### 3.3.2 Tool Execution Flow

```
USER REQUEST REQUIRING ACTION
    ↓
┌─────────────────┐
│ Intent Detection│ → Identify tool-needed intent
└────────┬────────┘
         ↓
┌─────────────────┐
│ Tool Selection  │ → Choose appropriate tool
└────────┬────────┘
         ↓
┌─────────────────┐
│ Authorization   │ ← Verify user permissions
└────────┬────────┘
         ↓
┌─────────────────┐
│ Confirmation    │ ← If high-risk action
│ (if needed)     │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Tool Execution  │ → Run tool with validated input
└────────┬────────┘
         ↓
┌─────────────────┐
│ Result          │ ← Parse and validate output
└────────┬────────┘
         ↓
┌─────────────────┐
│ Reasoning       │ ← Interpret results
└────────┬────────┘
         ↓
┌─────────────────┐
│ Response        │ ← Explain action taken
└────────┬────────┘
         ↓
      USER
```

---

## 4. APPLICATION SHELL ARCHITECTURE

### 4.1 Target Structure

```
┌─────────────────────────────────────────────────────────┐
│                    SPLASH SCREEN                         │
│  • Q360 Logo animation                                  │
│  • "from QNEX360" tagline                               │
│  • Smooth transition to main app                        │
└─────────────────────┬───────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│                    APPLICATION SHELL                     │
│  ┌───────────────────────────────────────────────────┐  │
│  │                   HEADER                           │  │
│  │  • Logo • Search • Notifications • Profile        │  │
│  └───────────────────────────────────────────────────┘  │
│  ┌──────────────┐ ┌─────────────────────────────────┐  │
│  │              │ │                                 │  │
│  │   SIDEBAR    │ │         MAIN CONTENT            │  │
│  │              │ │                                 │  │
│  │ • New Chat   │ │  ┌─────────────────────────┐   │  │
│  │ • History    │ │  │   AI WORKSPACE          │   │  │
│  │ • Dashboard  │ │  │   (Default Entry)       │   │  │
│  │ • Settings   │ │  └─────────────────────────┘   │  │
│  │              │ │                                 │  │
│  │ [Drawer on  │ │  ┌─────────────────────────┐   │  │
│  │  mobile]    │ │  │   DASHBOARD             │   │  │
│  │              │ │  │   (Command Center)      │   │  │
│  │              │ │  └─────────────────────────┘   │  │
│  │              │ │                                 │  │
│  │              │ │  ┌─────────────────────────┐   │  │
│  │              │ │  │   MODULE WORKSPACES     │   │  │
│  │              │ │  │   (Personal, Sales,     │   │  │
│  │              │ │  │    Stock, Projects)     │   │  │
│  │              │ │  └─────────────────────────┘   │  │
│  │              │ │                                 │  │
│  └──────────────┘ └─────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Navigation Hierarchy

```
Level 0: Splash Screen
    ↓
Level 1: AI Workspace (Primary Entry)
    ├── Level 2: Dashboard (Command Center)
    ├── Level 2: Personal Finance
    ├── Level 2: Business Modules
    │   ├── Sales
    │   ├── Inventory
    │   ├── Debts
    │   └── Invoices
    ├── Level 2: Projects
    ├── Level 2: Team/Employees
    ├── Level 2: Reports & Insights
    └── Level 2: Control Center (Settings)
        ├── Profile
        ├── Appearance (Theme)
        ├── Language
        ├── AI Settings
        ├── Notifications
        ├── Connected Accounts
        ├── Privacy & Data
        └── Security
```

### 4.3 Responsive Behavior

| Breakpoint | Sidebar | Navigation | Layout |
|------------|---------|------------|--------|
| < 640px (Mobile) | Hidden (drawer) | Bottom nav + drawer | Full-width content |
| 640-768px (Tablet) | Collapsible | Top nav + drawer | Adaptive grid |
| 768-1024px (Laptop) | Collapsible | Sidebar | Two-column |
| > 1024px (Desktop) | Persistent | Sidebar | Three-column optional |

---

## 5. DATA CORE ARCHITECTURE

### 5.1 Domain Model

```
┌──────────────────────────────────────────────────────────┐
│                     Q360 DATA CORE                       │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │  PERSONAL   │  │  BUSINESS   │  │  PROJECTS   │      │
│  │             │  │             │  │             │      │
│  │ • Income    │  │ • Sales     │  │ • Projects  │      │
│  │ • Expenses  │  │ • Products  │  │ • Tasks     │      │
│  │ • Savings   │  │ • Inventory │  │ • Budgets   │      │
│  │ • Goals     │  │ • Customers │  │ • Deadlines │      │
│  │ • Financial │  │ • Debts     │  │ • Progress  │      │
│  │   History   │  │ • Employees │  │ • Expenses  │      │
│  │             │  │ • Payroll   │  │             │      │
│  │             │  │ • Attendance│  │             │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
│                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │   REPORTS   │  │  CONNECTED  │  │   SHARED    │      │
│  │             │  │   DATA      │  │   CONTEXT   │      │
│  │ • Aggregates│  │             │  │             │      │
│  │ • Metrics   │  │ • Instagram │  │ • Users     │      │
│  │ • Trends    │  │ • TikTok    │  │ • Profiles  │      │
│  │ • Periods   │  │ • X/Twitter │  │ • Teams     │      │
│  │ • Generated │  │ • WhatsApp  │  │ • Permiss.  │      │
│  │   Reports   │  │ • More...   │  │ • Audit     │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### 5.2 Data Relationships

```
User
├── Profile
├── PersonalFinance
│   ├── Transactions
│   └── Goals
├── Business
│   ├── Sales
│   │   ├── SaleItems
│   │   └── Payments
│   ├── Products (Stock)
│   │   └── StockMovements
│   ├── Customers
│   │   └── Debts
│   ├── Employees
│   │   ├── Salaries
│   │   └── Attendance
│   └── Invoices
│       └── InvoiceItems
├── Projects
│   ├── Tasks
│   └── ProjectExpenses
├── Conversations
│   └── Messages
├── Memories
├── Files
└── ConnectedAccounts
    └── ImportedData
```

### 5.3 Data Access Pattern

```
┌─────────────────┐
│   AI Request    │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Authorization   │ ← Verify user owns data
└────────┬────────┘
         ↓
┌─────────────────┐
│ Tool Selection  │ → e.g., getSalesSummary
└────────┬────────┘
         ↓
┌─────────────────┐
│ Validated       │ ← Check input schema
│ Input           │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Minimum Data    │ ← Only fetch what's needed
│ Fetch           │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Controlled      │ ← Sanitize output
│ Output          │
└────────┬────────┘
         ↓
┌─────────────────┐
│ AI Processing   │
└─────────────────┘
```

**Key Principle:** AI NEVER receives unrestricted database access.

---

## 6. MEMORY ARCHITECTURE

### 6.1 Memory Classes

```
┌─────────────────────────────────────────────────────────┐
│                    MEMORY HIERARCHY                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  TEMPORARY                                              │
│  • Current conversation turn                           │
│  • Cleared after response                              │
│  • No persistence                                      │
│                                                         │
│  SESSION                                                │
│  • Current browser session                             │
│  • Cleared on logout/close                             │
│  • Short-term preferences                              │
│                                                         │
│  CONVERSATION                                           │
│  • Specific conversation thread                        │
│  • Persists until deleted                              │
│  • Context for follow-ups                              │
│                                                         │
│  PREFERENCE                                             │
│  • User settings                                       │
│  • Language, theme, response style                     │
│  • Explicitly set or learned                           │
│                                                         │
│  LONG_TERM                                              │
│  • Verified facts about user/business                  │
│  • High confidence threshold                           │
│  • User-controlled deletion                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 6.2 Memory Schema

```typescript
interface Memory {
  id: string;
  userId: string;
  type: 'TEMPORARY' | 'SESSION' | 'CONVERSATION' | 'PREFERENCE' | 'LONG_TERM';
  content: string;
  source: 'USER_EXPLICIT' | 'CONVERSATION_INFERRED' | 'SYSTEM_DERIVED';
  timestamp: Date;
  confidence: number; // 0.0 - 1.0
  scope: 'GLOBAL' | 'BUSINESS' | 'PERSONAL' | 'PROJECT';
  category: string;
  tags: string[];
  expiresAt?: Date;
  deletedAt?: Date;
  metadata: Record<string, any>;
}
```

### 6.3 Memory Lifecycle

```
┌─────────────┐
│ Extraction  │ ← From conversation or explicit input
└──────┬──────┘
       ↓
┌─────────────┐
│ Validation  │ ← Check accuracy, confidence
└──────┬──────┘
       ↓
┌─────────────┐
│ Classification│ → Determine memory type
└──────┬──────┘
       ↓
┌─────────────┐
│ Storage     │ ← With metadata
└──────┬──────┘
       ↓
┌─────────────┐
│ Retrieval   │ ← When relevant
└──────┬──────┘
       ↓
┌─────────────┐
│ Application │ ← Use in context
└──────┬──────┘
       ↓
┌─────────────┐
│ Retention   │ ← Based on type/rules
│ Check       │
└──────┬──────┘
       ↓
    ┌──┴──┐
    ↓     ↓
 Keep  Delete
```

### 6.4 Privacy Controls

Users must control:
- ✅ What memories are stored
- ✅ Memory deletion
- ✅ Memory export
- ✅ Which conversations use memories
- ✅ Memory categories (business vs personal)
- ✅ Automatic expiration

---

## 7. TOOL & ACTION ARCHITECTURE

### 7.1 Tool Registry

```typescript
interface Tool {
  id: string;
  name: string;
  description: string;
  version: string;
  inputSchema: JSONSchema;
  outputSchema: JSONSchema;
  requiresAuth: boolean;
  requiredPermissions: Permission[];
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  requiresAudit: boolean;
  hasSideEffects: boolean;
  timeout: number;
  retryPolicy: RetryConfig;
}
```

### 7.2 Tool Categories

| Category | Tools | Risk | Confirmation |
|----------|-------|------|--------------|
| **READ** | `getSales`, `getStock`, `getProjects` | LOW | None |
| **ANALYZE** | `analyzeProfit`, `comparePeriods` | LOW | None |
| **DRAFT** | `createInvoiceDraft`, `generateReportDraft` | MEDIUM | Review before send |
| **EXECUTE** | `recordSale`, `addProduct` | HIGH | Explicit confirm |
| **DELETE** | `deleteTransaction`, `removeEmployee` | CRITICAL | Strong confirm + reason |
| **PAYMENT** | `processPayment`, `sendMoney` | CRITICAL | Multi-step secure flow |

### 7.3 Available Tools (Target)

**Sales Tools:**
- `searchSales` — Find sales transactions
- `getSalesSummary` — Aggregated sales data
- `recordSale` — Create new sale
- `updateSale` — Modify existing sale
- `deleteSale` — Remove sale (high-risk)

**Inventory Tools:**
- `searchStock` — Find products
- `getStockLevels` — Current inventory
- `addProduct` — New product
- `updateStock` — Adjust quantity
- `deleteProduct` — Remove product

**Financial Tools:**
- `getIncome` — Income data
- `getExpenses` — Expense data
- `calculateProfit` — Profit calculation
- `getCashFlow` — Cash flow analysis
- `getDebts` — Outstanding debts
- `recordExpense` — New expense

**Project Tools:**
- `getProjects` — List projects
- `getProjectStatus` — Project details
- `createProject` — New project
- `addTask` — New task
- `updateTaskStatus` — Progress update

**Employee Tools:**
- `getEmployees` — Team list
- `getPayrollStatus` — Salary info
- `recordAttendance` — Check-in/out
- `processPayroll` — Salary payment

**Document Tools:**
- `generateInvoice` — Create invoice PDF
- `generateReport` — Generate report DOCX/PDF
- `exportData` — Export to CSV/XLSX

**Analysis Tools:**
- `analyzeTrends` — Trend analysis
- `comparePeriods` — Period comparison
- `forecastRevenue` — Revenue projection
- `identifyAnomalies` — Detect unusual patterns

**Communication Tools:**
- `sendMessage` — Send notification
- `createReminder` — Set reminder
- `scheduleTask` — Schedule future action

---

## 8. SECURITY ARCHITECTURE

### 8.1 Security Layers

```
┌─────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  LAYER 1: NETWORK                                       │
│  • HTTPS everywhere                                    │
│  • CSP headers                                         │
│  • CORS restrictions                                   │
│  • Rate limiting                                       │
│                                                         │
│  LAYER 2: AUTHENTICATION                                │
│  • Secure session management                           │
│  • Token rotation                                      │
│  • MFA support (future)                                │
│  • Session timeout                                     │
│                                                         │
│  LAYER 3: AUTHORIZATION                                 │
│  • Row-level security (RLS)                            │
│  • Permission-based access                             │
│  • Resource ownership verification                     │
│  • Tool-level permissions                              │
│                                                         │
│  LAYER 4: INPUT VALIDATION                              │
│  • Schema validation                                   │
│  • Sanitization                                        │
│  • Type checking                                       │
│  • Length limits                                       │
│                                                         │
│  LAYER 5: DATA PROTECTION                               │
│  • Encryption at rest                                  │
│  • Encryption in transit                               │
│  • Sensitive field masking                             │
│  • Secure key management                               │
│                                                         │
│  LAYER 6: AUDIT & MONITORING                            │
│  • Comprehensive logging                               │
│  • Anomaly detection                                   │
│  • Alert systems                                       │
│  • Incident response                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 8.2 Authentication Flow

```
┌─────────────┐
│   Login     │
└──────┬──────┘
       ↓
┌─────────────┐
│  Validate   │
│ Credentials │
└──────┬──────┘
       ↓
┌─────────────┐
│  Create     │
│  Session    │
└──────┬──────┘
       ↓
┌─────────────┐
│  Set Secure │
│  Cookie     │
└──────┬──────┘
       ↓
┌─────────────┐
│  Redirect   │
│  to App     │
└─────────────┘
```

### 8.3 Authorization Model

```typescript
interface AuthorizationCheck {
  userId: string;
  action: 'READ' | 'CREATE' | 'UPDATE' | 'DELETE';
  resource: ResourceType;
  resourceId: string;
  context: RequestContext;
}

interface Permission {
  resource: ResourceType;
  actions: Action[];
  conditions: Condition[];
}
```

**Authorization Rules:**
1. User must be authenticated
2. User must own the resource OR have explicit permission
3. Tool execution requires additional permission check
4. High-risk actions require re-authentication
5. All authorization checks are logged

---

## 9. PRIVACY ARCHITECTURE

### 9.1 Privacy Boundaries

| Data Type | Access Control | Retention | User Control |
|-----------|---------------|-----------|--------------|
| Personal Finance | User only | Indefinite | Export/Delete |
| Business Data | User + Team (if shared) | Indefinite | Export/Delete |
| Employee Info | User + HR roles | Legal requirement | Access request |
| Conversations | User only | Until deleted | Full control |
| Memories | User only | Configurable | Approve/Reject |
| Files | User only | Until deleted | Full control |
| Voice Data | User only | After processing | Opt-in/out |
| Connected Accounts | User only | Token lifetime | Disconnect |
| AI Traces | Internal | 90 days | Anonymize |

### 9.2 Privacy Controls

**User-accessible controls:**
1. Data export (all categories)
2. Data deletion (selective or full)
3. Memory management
4. Conversation history toggle
5. AI data access permissions
6. Connected account management
7. Voice data retention setting
8. Analytics opt-out

### 9.3 Data Minimization

- Collect only necessary data
- Process locally when possible
- Anonymize analytics data
- Aggregate where feasible
- Delete when no longer needed

---

## 10. OBSERVABILITY ARCHITECTURE

### 10.1 Logging Strategy

```typescript
interface LogEntry {
  timestamp: Date;
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';
  requestId: string;
  userId?: string;
  traceId?: string;
  action?: string;
  tool?: string;
  duration?: number;
  metadata?: Record<string, any>;
  error?: {
    message: string;
    stack?: string;
    code?: string;
  };
}
```

### 10.2 Tracing

Every request gets a unique `traceId` that flows through:
1. Gateway entry
2. Engine processing
3. Tool execution
4. Model invocation
5. Response generation
6. Client delivery

### 10.3 Metrics

**Key Metrics:**
- Request latency (p50, p95, p99)
- Tool execution time
- Model response time
- Error rates by category
- User engagement metrics
- Data query performance
- Cache hit rates

### 10.4 Alerts

**Critical Alerts:**
- Error rate > 5%
- Latency p99 > 5s
- Authentication failures spike
- Database connection issues
- External integration failures

---

## 11. DEPLOYMENT ARCHITECTURE

### 11.1 Environment Strategy

```
┌─────────────────────────────────────────────────────────┐
│                  ENVIRONMENTS                            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  DEVELOPMENT (Local)                                    │
│  • Local Supabase or mock                               │
│  • Hot reload                                          │
│  • Debug tools enabled                                 │
│  • Mock AI responses                                   │
│                                                         │
│  STAGING (Preview)                                      │
│  • Clone of production data (anonymized)               │
│  • Full feature set                                  │
│  • Performance testing                                 │
│  • Integration testing                                 │
│                                                         │
│  PRODUCTION (Live)                                      │
│  • Real user data                                      │
│  • Monitoring enabled                                  │
│  • Auto-scaling                                        │
│  • CDN distribution                                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 11.2 Deployment Pipeline

```
Git Push
    ↓
┌─────────────┐
│ Lint &      │
│ Type Check  │
└──────┬──────┘
       ↓
┌─────────────┐
│ Unit Tests  │
└──────┬──────┘
       ↓
┌─────────────┐
│ Build       │
└──────┬──────┘
       ↓
┌─────────────┐
│ Integration │
│ Tests       │
└──────┬──────┘
       ↓
┌─────────────┐
│ Deploy to   │
│ Staging     │
└──────┬──────┘
       ↓
┌─────────────┐
│ Manual      │
│ Approval    │
└──────┬──────┘
       ↓
┌─────────────┐
│ Deploy to   │
│ Production  │
└──────┬──────┘
       ↓
┌─────────────┐
│ Smoke       │
│ Tests       │
└──────┬──────┘
       ↓
┌─────────────┐
│ Monitor     │
│ & Alert     │
└─────────────┘
```

---

## 12. MIGRATION STRATEGY

### 12.1 Migration Phases

**Phase 1: Foundation (Batch 2)**
- Create application shell
- Implement splash screen
- Set up design tokens
- Build AI workspace foundation
- Preserve existing data access

**Phase 2: Data Core (Batch 3)**
- Normalize data models
- Implement context engine
- Build memory infrastructure
- Create tool registry
- Establish permissions

**Phase 3: Intelligence (Batch 4)**
- Implement intent/entity engines
- Build reasoning layer
- Add language detection
- Create orchestration
- Integrate with data core

**Phase 4: Advanced Features (Batch 5)**
- File intelligence
- Document generation
- Voice interface
- Web research
- External integrations

**Phase 5: Hardening (Batch 6)**
- Security fixes
- Performance optimization
- Testing suite
- Documentation
- Production deployment

### 12.2 Backward Compatibility

During migration:
- Old URLs redirect to new structure
- Existing data remains accessible
- User sessions preserved
- Gradual feature rollout
- Rollback capability maintained

### 12.3 Data Migration

```sql
-- Example: Preserving existing data
INSERT INTO new_sales (id, user_id, amount, date, created_at)
SELECT id, user_id, jumla, tarehe, created_at
FROM old_mauzo;

-- Verify counts match
SELECT COUNT(*) FROM old_mauzo;
SELECT COUNT(*) FROM new_sales;
```

---

## 13. FUTURE LOCAL/PRIVATE AI ARCHITECTURE

### 13.1 Why Local/Private

- Data sovereignty
- Reduced latency
- Cost control
- Offline capability
- Privacy compliance
- Customization

### 13.2 Target Architecture

```
┌─────────────────────────────────────────────────────────┐
│              MODEL RUNTIME INTERFACE                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  CloudModelRuntime (Current/Fallback)                   │
│  • Anthropic Claude                                    │
│  • OpenAI GPT                                          │
│  • Other providers                                     │
│                                                         │
│  PrivateModelRuntime (Target)                           │
│  • Self-hosted on user infrastructure                  │
│  • Full data control                                   │
│  • Custom fine-tuning                                  │
│                                                         │
│  LocalModelRuntime (Advanced)                           │
│  • On-device inference                                 │
│  • Complete offline operation                          │
│  • Maximum privacy                                     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 13.3 Runtime Switching

```typescript
// Configuration-driven runtime selection
const runtime = ModelRuntimeFactory.create({
  type: config.ai.runtime, // 'cloud' | 'private' | 'local'
  endpoint: config.ai.endpoint,
  model: config.ai.model,
  credentials: config.ai.credentials,
});

// Intelligence core uses runtime transparently
const response = await runtime.generate(messages);
```

---

## 14. BATCH DEPENDENCY GRAPH

```
┌─────────────────────────────────────────────────────────┐
│              BATCH DEPENDENCIES                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  BATCH 1: Research & Architecture                       │
│  └─► Produces: Blueprints, audits, specs               │
│                                                         │
│  BATCH 2: Design System + Shell                         │
│  ├─► Depends: Batch 1 specs                            │
│  └─► Produces: Tokens, components, shell, splash       │
│                                                         │
│  BATCH 3: Data Core                                     │
│  ├─► Depends: Batch 2 shell                            │
│  └─► Produces: Context, memory, tools, permissions     │
│                                                         │
│  BATCH 4: AI Intelligence                               │
│  ├─► Depends: Batch 3 data core + tools                │
│  └─► Produces: NLU, reasoning, orchestration           │
│                                                         │
│  BATCH 5: Multimodal + Advanced                         │
│  ├─► Depends: Batch 4 intelligence                     │
│  └─► Produces: Files, voice, web, integrations         │
│                                                         │
│  BATCH 6: Hardening + Launch                            │
│  ├─► Depends: All previous batches                     │
│  └─► Produces: Security, tests, docs, deployment       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 14.1 Cross-Batch Dependencies

| Artifact | Created In | Used In |
|----------|------------|---------|
| Design tokens | Batch 2 | Batches 3-6 |
| Application shell | Batch 2 | Batches 3-6 |
| Data models | Batch 3 | Batches 4-6 |
| Tool registry | Batch 3 | Batches 4-6 |
| Intelligence core | Batch 4 | Batches 5-6 |
| Test framework | Batch 6 | All batches (retrofit) |

---

## 15. SUCCESS CRITERIA

### 15.1 Functional Requirements

- [ ] AI workspace is primary entry point
- [ ] Dashboard serves as command center
- [ ] All business modules accessible
- [ ] Conversation history works
- [ ] Memory persists appropriately
- [ ] Tools execute securely
- [ ] Multi-language support functional
- [ ] Responsive on all devices

### 15.2 Non-Functional Requirements

- [ ] Page load < 3s on 3G
- [ ] AI response < 2s for simple queries
- [ ] 99.9% uptime
- [ ] Zero critical security vulnerabilities
- [ ] WCAG 2.1 AA accessibility
- [ ] GDPR compliant
- [ ] SOC 2 ready (future)

### 15.3 Quality Metrics

- [ ] > 80% test coverage
- [ ] Zero TypeScript errors
- [ ] ESLint passing
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] Best practices score > 90

---

## 16. APPENDIX

### 16.1 Glossary

| Term | Definition |
|------|------------|
| **AI Gateway** | Entry point for all AI interactions |
| **Intelligence Core** | Collection of engines powering AI capabilities |
| **Tool** | Validated, authorized action the AI can take |
| **Memory** | Persisted information about user/business |
| **Context** | Current conversation + user + temporal state |
| **Runtime** | Model execution environment |
| **RLS** | Row Level Security (Supabase) |

### 16.2 References

- Supabase Documentation: https://supabase.com/docs
- Tabler Icons: https://tabler-icons.io
- Vercel Deployment: https://vercel.com/docs
- WCAG Guidelines: https://www.w3.org/WAI/WCAG21/quickref/

---

**END OF MASTER ARCHITECTURE DOCUMENT**
