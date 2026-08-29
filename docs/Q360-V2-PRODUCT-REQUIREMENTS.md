# Q360 AI V2 — PRODUCT REQUIREMENTS DOCUMENT

**Version:** 2.0  
**Date:** 2025-01-XX  
**Status:** Authoritative Product Specification  
**Classification:** Batch 1 Deliverable

---

## 1. PRODUCT VISION

Q360 AI V2 evolves from a collection of business-management pages into an **AI-first Business + Personal Intelligence Operating System**.

### 1.1 Core Philosophy

```
DATA → UNDERSTANDING → INTELLIGENCE → INSIGHT → RECOMMENDATION → ACTION
```

### 1.2 Product Definition

Q360 AI is:
- An AI-first workspace where conversation is the primary interface
- A unified data platform connecting personal finance, business operations, and projects
- An intelligent assistant that understands context, remembers preferences, and takes action
- A privacy-first system where users control their data and AI permissions

### 1.3 Non-Goals

Q360 AI is NOT:
- A chatbot wrapper around a CRUD application
- Dependent on external AI providers for long-term architecture
- A subscription-gated product during the first two months
- An emoji-decorated UI
- A hardcoded Q&A system

---

## 2. USER PERSONAS

### 2.1 Primary Personas

**Jumanne — Small Business Owner**
- Runs a retail shop in Dar es Salaam
- Needs to track sales, inventory, and expenses
- Wants quick insights without manual analysis
- Uses mobile phone primarily
- Language: Swahili

**Sarah — Freelance Professional**
- Manages multiple client projects
- Tracks personal and business finances separately
- Needs invoicing and payment tracking
- Uses laptop and tablet
- Language: English

**Mohammed — Growing Enterprise**
- Has employees to manage
- Needs payroll and attendance tracking
- Requires detailed reports for stakeholders
- Uses desktop primarily
- Language: Arabic

### 2.2 User Goals

| Goal | Priority | Frequency |
|------|----------|-----------|
| Record a sale | HIGH | Daily |
| Check inventory | HIGH | Daily |
| View revenue/profit | HIGH | Weekly |
| Generate invoice | MEDIUM | Weekly |
| Track expenses | HIGH | Daily |
| Manage employees | MEDIUM | Weekly |
| Monitor project progress | MEDIUM | Weekly |
| Get business insights | HIGH | Daily |
| Ask questions about data | HIGH | Daily |

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 AI Workspace (Primary Entry)

**FR-AI-001:** System shall open with a branded splash screen
- Display Q360 logo animation
- Show "from QNEX360" tagline
- Smooth transition to AI workspace

**FR-AI-002:** AI workspace shall be the default landing page after authentication
- No dashboard redirect before AI
- AI becomes the front door

**FR-AI-003:** System shall support text-based conversations
- User can type messages
- AI responds with relevant answers
- Support for follow-up questions

**FR-AI-004:** System shall maintain conversation history
- Grouped by date (Today, Yesterday, Earlier)
- Searchable history
- Continue previous conversations
- Delete conversations

**FR-AI-005:** System shall support New Chat creation
- Fresh conversational context
- Independent visible thread
- May use authorized long-term memory

**FR-AI-006:** System shall display AI tool activity transparently
- Show when AI is searching data
- Display calculation steps
- Indicate tool usage

### 3.2 Dashboard (Command Center)

**FR-DB-001:** Dashboard shall display card-based summaries
- Revenue cards
- Profit cards
- Expense cards
- Stock status
- Debt alerts
- Employee count
- Project status

**FR-DB-002:** Cards shall prioritize information hierarchy
1. Important financial/business state
2. Risks/alerts
3. AI insights
4. Operational summaries
5. Trends
6. Secondary information

**FR-DB-003:** Dashboard shall provide quick actions
- Record sale
- Add expense
- Create invoice
- New project

### 3.3 Personal Finance

**FR-PF-001:** System shall track personal income
- Multiple income sources
- Categorization
- Date tracking

**FR-PF-002:** System shall track personal expenses
- Multiple expense categories
- Receipt attachment (future)
- Recurring expenses

**FR-PF-003:** System shall support financial goals
- Goal creation
- Progress tracking
- Target dates

### 3.4 Business Management

**FR-BM-001:** System shall record sales transactions
- Product selection
- Quantity and price
- Customer info (optional)
- Payment method

**FR-BM-002:** System shall manage inventory/stock
- Product catalog
- Stock levels
- Low stock alerts
- Stock movements

**FR-BM-003:** System shall track debts
- Incoming debts (receivables)
- Outgoing debts (payables)
- Payment tracking
- Reminders

**FR-BM-004:** System shall generate invoices
- Custom invoice numbers
- Line items
- Tax calculation
- PDF generation (future)

### 3.5 Project Management

**FR-PM-001:** System shall create and track projects
- Project details
- Budget tracking
- Timeline
- Status

**FR-PM-002:** System shall manage project tasks
- Task creation
- Assignments
- Deadlines
- Progress updates

### 3.6 Employee Management

**FR-EM-001:** System shall maintain employee records
- Personal information
- Position
- Salary
- Contact details

**FR-EM-002:** System shall track attendance
- Check-in/out
- Absence tracking
- Monthly summaries

**FR-EM-003:** System shall process payroll
- Salary calculation
- Payment recording
- History

### 3.7 Reports & Analytics

**FR-RA-001:** System shall generate business reports
- Sales reports
- Profit/loss
- Expense breakdowns
- Trend analysis

**FR-RA-002:** Reports shall be AI-generatable
- Natural language queries
- Custom date ranges
- Comparative analysis

### 3.8 Settings & Control Center

**FR-SC-001:** System shall provide user profile management
- Personal information
- Business details
- Preferences

**FR-SC-002:** System shall support appearance settings
- Light theme
- Dark theme
- Font size (future)

**FR-SC-003:** System shall support language settings
- UI language selection (5 languages)
- Response language preference

**FR-SC-004:** System shall provide AI settings
- Memory controls
- Conversation history toggle
- AI data access permissions

**FR-SC-005:** System shall provide privacy controls
- Data export
- Data deletion
- Connected accounts management

---

## 4. NON-FUNCTIONAL REQUIREMENTS

### 4.1 Performance

**NFR-PER-001:** Page load time shall be < 3 seconds on 3G networks

**NFR-PER-002:** AI response time shall be < 2 seconds for simple queries

**NFR-PER-003:** Application shall achieve Lighthouse performance score > 90

### 4.2 Security

**NFR-SEC-001:** All data transmission shall use HTTPS

**NFR-SEC-002:** Authentication shall use secure session management

**NFR-SEC-003:** Database queries shall implement Row Level Security

**NFR-SEC-004:** No secrets shall be exposed in client-side code

### 4.3 Privacy

**NFR-PRI-001:** Users shall control what data AI can access

**NFR-PRI-002:** Users shall be able to export all their data

**NFR-PRI-003:** Users shall be able to delete all their data

**NFR-PRI-004:** Conversations shall be private to the user

### 4.4 Accessibility

**NFR-ACC-001:** Application shall meet WCAG 2.1 AA standards

**NFR-ACC-002:** Keyboard navigation shall be fully supported

**NFR-ACC-003:** Screen reader compatibility shall be maintained

### 4.5 Reliability

**NFR-REL-001:** System uptime shall be 99.9%

**NFR-REL-002:** Data shall be backed up daily

**NFR-REL-003:** Error recovery shall be graceful

### 4.6 Scalability

**NFR-SCL-001:** System shall support 10,000 concurrent users

**NFR-SCL-002:** Database shall handle 1M+ records per user table

**NFR-SCL-003:** AI infrastructure shall auto-scale based on demand

---

## 5. LANGUAGE REQUIREMENTS

### 5.1 Primary UI Languages

The system shall support exactly five primary UI languages:

1. **Kiswahili** (Default for Tanzania market)
2. **English** (International business)
3. **Arabic** (Middle East expansion, RTL support required)
4. **French** (East/Central Africa)
5. **Portuguese** (Brazil/Mozambique/Angola)

### 5.2 Input Language Detection

**FR-LANG-001:** System shall detect arbitrary input language
- Spanish input → Spanish response
- German input → German response
- Hindi input → Hindi response
- Chinese input → Chinese response

**FR-LANG-002:** System shall handle mixed-language input
- Code-switching support
- Contextual understanding

**FR-LANG-003:** System shall handle spelling variations
- Common misspellings
- Slang terms
- Abbreviations

### 5.3 RTL Support

**FR-LANG-004:** Arabic UI shall support right-to-left layout
- Mirrored navigation
- RTL text alignment
- RTL form inputs

---

## 6. RESPONSIVE DESIGN REQUIREMENTS

### 6.1 Device Support

| Device Category | Screen Width | Priority |
|-----------------|--------------|----------|
| Mobile Phone | < 640px | CRITICAL |
| Tablet | 640px - 1024px | HIGH |
| Laptop | 1024px - 1440px | HIGH |
| Desktop | > 1440px | MEDIUM |

### 6.2 Mobile Requirements

**FR-RSP-001:** Mobile AI workspace shall be full-screen conversation
- Top header with menu drawer
- Full-width message bubbles
- Sticky message composer
- Touch-friendly controls

**FR-RSP-002:** Sidebar shall become collapsible drawer on mobile
- Swipe to open
- Overlay on content
- Close on outside tap

**FR-RSP-003:** Forms shall be touch-optimized
- Large tap targets (44px minimum)
- Appropriate input types
- Mobile keyboard optimization

### 6.3 Desktop Requirements

**FR-RSP-004:** Desktop shall support resizable sidebar
- Collapsible
- State-persistent
- Wider content area

---

## 7. LAUNCH REQUIREMENTS (FIRST 2 MONTHS FREE)

### 7.1 Disabled Features During Launch

**FR-LCH-001:** Subscription UI shall be hidden from navigation

**FR-LCH-002:** Billing/payment flows shall be disabled

**FR-LCH-003:** Plan selection shall not be shown

**FR-LCH-004:** All users shall have access to Professional features

### 7.2 Preserved Architecture

**FR-LCH-005:** Subscription data model shall be preserved for future monetization

**FR-LCH-006:** Usage tracking may continue internally (privacy-respecting)

---

## 8. INTEGRATION REQUIREMENTS

### 8.1 Current Integrations

**FR-INT-001:** Supabase integration for database and authentication

### 8.2 Future Integrations (Planned)

| Integration | Purpose | Priority | Phase |
|-------------|---------|----------|-------|
| Instagram | Marketing analytics | Medium | Batch 5 |
| TikTok | Marketing analytics | Medium | Batch 5 |
| X/Twitter | Marketing analytics | Low | Batch 5 |
| WhatsApp Business | Communication | Medium | Batch 5 |
| Stripe/PayPal | Payments | Future | Post-launch |
| Local AI models | Private inference | High | Batch 6+ |

### 8.3 Integration Principles

**FR-INT-002:** All integrations shall use official APIs where available

**FR-INT-003:** OAuth shall be used for authentication where supported

**FR-INT-004:** Token security shall be maintained

**FR-INT-005:** Users shall be able to disconnect integrations

---

## 9. FILE INTELLIGENCE REQUIREMENTS

### 9.1 Supported File Types (Future)

**FR-FILE-001:** System shall accept file uploads
- PDF documents
- DOCX documents
- XLSX spreadsheets
- PPTX presentations
- CSV data files
- TXT text files
- Images (JPEG, PNG)

### 9.2 File Processing

**FR-FILE-002:** System shall extract content from uploaded files

**FR-FILE-003:** System shall index file content for search

**FR-FILE-004:** System shall generate new files
- DOCX reports
- XLSX exports
- PPTX presentations
- PDF invoices/reports

---

## 10. VOICE INTERFACE REQUIREMENTS (FUTURE)

### 10.1 Voice Input

**FR-VOICE-001:** System shall support speech-to-text input
- Multiple languages
- Noise handling
- Punctuation detection

### 10.2 Voice Output

**FR-VOICE-002:** System shall support text-to-speech responses
- Natural voice
- Multiple languages
- Speed control

---

## 11. WEB RESEARCH REQUIREMENTS (FUTURE)

### 11.1 External Information

**FR-WEB-001:** System shall determine when external information is needed

**FR-WEB-002:** System shall search the web for current information

**FR-WEB-003:** System shall cite sources properly

**FR-WEB-004:** System shall distinguish between:
- Known from Q360 internal data
- Found on the web

---

## 12. ACCEPTANCE CRITERIA

### 12.1 Must Have (Launch Critical)

- [ ] AI workspace as primary entry point
- [ ] Conversation functionality working
- [ ] Dashboard with key metrics
- [ ] Sales recording and viewing
- [ ] Inventory management
- [ ] Personal finance tracking
- [ ] Project management
- [ ] Employee management
- [ ] Basic reports
- [ ] User authentication
- [ ] Settings/Profile management
- [ ] Mobile responsive design
- [ ] Light/dark theme
- [ ] Swahili and English language support

### 12.2 Should Have (Post-Launch)

- [ ] Arabic/French/Portuguese languages
- [ ] RTL layout support
- [ ] Advanced AI reasoning
- [ ] Tool execution with confirmation
- [ ] Memory persistence
- [ ] File upload/analysis
- [ ] Document generation
- [ ] Voice interface
- [ ] Web research
- [ ] External integrations

### 12.3 Nice to Have (Future)

- [ ] Marketing intelligence
- [ ] Social media integration
- [ ] Advanced forecasting
- [ ] Team collaboration
- [ ] API for developers
- [ ] White-label options

---

## 13. METRICS & KPIs

### 13.1 User Engagement Metrics

- Daily Active Users (DAU)
- Weekly Active Users (WAU)
- Monthly Active Users (MAU)
- Session duration
- Conversations per user per day
- Features used per session

### 13.2 Business Metrics

- User retention (D1, D7, D30)
- Conversion rate (free to paid, post-trial)
- Churn rate
- Customer Lifetime Value (LTV)

### 13.3 Technical Metrics

- API response time
- Error rate
- Uptime percentage
- Page load time
- AI response latency

---

## 14. ASSUMPTIONS & CONSTRAINTS

### 14.1 Assumptions

- Users have internet connectivity
- Users have basic digital literacy
- Supabase remains available and stable
- AI models will continue improving

### 14.2 Constraints

- First two months must be free (no billing)
- No external AI provider lock-in
- Must work on low-end mobile devices
- Must support low-bandwidth environments

### 14.3 Dependencies

- Supabase for database and auth
- Vercel for hosting
- AI provider (temporary until local deployment)
- Tabler Icons for iconography
- Google Fonts for typography

---

**END OF PRODUCT REQUIREMENTS DOCUMENT**
