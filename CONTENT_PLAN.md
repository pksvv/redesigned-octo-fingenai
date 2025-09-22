# Finance GenAI Strategy Portal - Content Plan

## Implementation Strategy
- Remove legacy Swimlane1.jsx, Swimlane2.jsx etc. files
- Update all sections to use `<SectionLayout>` component with standardized props
- Add SVG placeholders from `/src/assets/svgs/<sectionName>.svg`
- Implement Amex Dark Blue theme with clean white cards
- Include dummy URLs where specified

---

## Slide 1: Presentation & Use Cases

**Header:** Presentation & Use Cases
**Subheader:** Business-facing layer — where Finance teams interact with GenAI.
**SVG:** `/src/assets/svgs/presentation-use-cases.svg`

### Cards/Buckets:

#### Card 1: Efficiency
- **Title:** Efficiency
- **Description:** Streamline financial operations with AI-powered automation
- **Details:**
  - Variance Analysis → auto-explain differences across periods
  - RCA (Root Cause Analysis) → AI-based anomaly diagnostics
  - Automated Close → AI assists in period-end book closure

#### Card 2: Compliance
- **Title:** Compliance
- **Description:** AI-driven compliance and regulatory support tools
- **Details:**
  - Tax Copilot → draft filings, policy Q&A
    - **Link:** https://placeholder.internal/tax-copilot
  - Tax Audit Assistant → prep tie-outs, audit narratives

#### Card 3: Insight
- **Title:** Insight
- **Description:** Advanced analytics and forecasting capabilities
- **Details:**
  - Financial Insights Assistant 2.0 → modernized, AI-powered analysis
  - Forecasting & Scenario GPTs → forward-looking modeling

### Embedded Copilots (Additional Content):
- TM1 Copilot
- CIA (Conga Copilot) → Copilot for contract & compliance workflows
  - **Link:** https://placeholder.internal/conga-compliance
- Oracle Assistant

**Callout Note:** Grouped into Efficiency, Compliance, and Insight buckets to show direct business value. CIA moved under Compliance.

---

## Slide 2: Agents & Orchestration

**Header:** Agents & Orchestration
**Subheader:** Middleware coordinating workflows and ensuring oversight.
**SVG:** `/src/assets/svgs/agents-orchestration.svg`

### Cards/Components:

#### Card 1: Finance In-house Agents
- **Title:** Finance In-house Agents
- **Description:** Custom-built AI agents for finance-specific workflows
- **Details:**
  - MCP (Model Context Protocol)
  - AI Workflow Orchestrator
  - A2A Protocol Server

#### Card 2: Vendor Agents (Highlighted)
- **Title:** Vendor Agents
- **Description:** Third-party AI solutions integrated into finance workflows
- **Details:**
  - External AI services and tools
  - Partner integrations
  - Vendor API management

#### Card 3: Human Oversight / Control Tower
- **Title:** Human Oversight / Control Tower
- **Description:** Governance layer ensuring compliance and human control
- **Details:**
  - Approval workflows
  - Audit trails
  - Risk monitoring

**Callout Note:** Control Tower ensures compliance: AI suggests, humans approve, systems record.

---

## Slide 3: Data & Integration

**Header:** Data & Integration
**Subheader:** The backbone ensuring quality, governance, and context.
**SVG:** `/src/assets/svgs/data-integration.svg`

### Cards/Buckets:

#### Card 1: Data Tiers
- **Title:** Data Tiers
- **Description:** Structured data classification for quality assurance
- **Details:**
  - Authoritative → SEC-grade, audited data
  - Derived → Processed from authoritative sources
  - Exploratory → Development and testing data

#### Card 2: Data Intelligence
- **Title:** Data Intelligence
- **Description:** Advanced data understanding and retrieval systems
- **Details:**
  - Knowledge Graphs → Entity relationships and context
  - Self-Service RAG → Retrieval-augmented generation

#### Card 3: Integration & Control
- **Title:** Integration & Control
- **Description:** Comprehensive data management and governance
- **Details:**
  - Structured APIs/SQLs → Standardized data access
  - Unstructured Data → Document and text processing
  - Tools Registry → Catalog of approved tools
  - Data Governance & Lineage → Traceability and compliance

**Callout Note:** Tiering prevents mixing SEC-grade data with exploratory analysis.

---

## Slide 4: Model Layer

**Header:** Model Layer
**Subheader:** AI engines powering copilots and agents.
**SVG:** `/src/assets/svgs/model-layer.svg`

### Cards/Models:

#### Card 1: GPT LLM API (Highlighted)
- **Title:** GPT LLM API
- **Description:** Primary large language model integration for enterprise use
- **Details:**
  - OpenAI GPT-4 integration
  - Enterprise-grade API access
  - Rate limiting and cost management

#### Card 2: Custom GPTs / Sandbox GPTs
- **Title:** Custom GPTs / Sandbox GPTs
- **Description:** Safe innovation funnel with no PII for development
- **Details:**
  - Sandbox environment for testing
  - Custom model fine-tuning
  - Innovation pipeline
- **Link:** https://square.americanexpress.com/ChatGPT-TermsnConditions

#### Card 3: Specialized AI Models
- **Title:** Specialized AI Models
- **Description:** Multi-modal and role-specific AI capabilities
- **Details:**
  - Multimodal APIs (text + tables + docs + voice)
  - Local / Regulated APIs (Llama, Mistral)
  - Role-Based Copilots → Tax GPT, Treasury GPT, FP&A GPT

**Callout Note:** Graduation path → Sandbox GPT → Pilot → Enterprise Copilot. Reference ChatGPT Enterprise ToU (no PII, sandbox only).

---

## Slide 5: Infrastructure & Security

**Header:** Infrastructure & Security
**Subheader:** The foundation enabling scale, compliance, and trust.
**SVG:** `/src/assets/svgs/infrastructure-security.svg`

### Cards/Components:

#### Card 1: Cloud & Operations
- **Title:** Cloud & Operations
- **Description:** Hybrid infrastructure with operational excellence
- **Details:**
  - Hybrid Cloud + On-Prem deployment
  - ModelOps / AgentOps → ML lifecycle management
  - Scalable container orchestration

#### Card 2: Financial & Risk Operations
- **Title:** Financial & Risk Operations
- **Description:** Cost management and risk monitoring for AI systems
- **Details:**
  - AI FinOps → cost visibility, ROI attribution
  - RiskOps → drift detection, hallucination logs
  - Performance optimization

#### Card 3: Security & Monitoring
- **Title:** Security & Monitoring
- **Description:** Comprehensive security and observability framework
- **Details:**
  - Zero-Trust Security architecture
  - Observability & Monitoring tools
  - Compliance automation

**Callout Note:** Provides resilience, scalability, and governance guardrails.

---

## Technical Implementation Notes

### File Structure Changes:
1. **Remove:** All legacy Swimlane[X].jsx files
2. **Update:** Each section page to use SectionLayout component
3. **Add:** SVG assets in `/src/assets/svgs/` directory
4. **Enhance:** Card data structure with links and detailed content

### Component Updates:
- **SectionLayout.jsx:** Support for SVG assets and enhanced card structure
- **Card Component:** Add support for external links and expanded details
- **Styling:** Ensure Amex Dark Blue theme consistency

### Dummy Links to Implement:
1. `https://placeholder.internal/tax-copilot`
2. `https://placeholder.internal/conga-compliance`
3. `https://square.americanexpress.com/ChatGPT-TermsnConditions`

### SVG Placeholders Needed:
1. `presentation-use-cases.svg`
2. `agents-orchestration.svg`
3. `data-integration.svg`
4. `model-layer.svg`
5. `infrastructure-security.svg`

---

## Next Steps

1. **Confirm Content Plan** ✅
2. Create SVG placeholder assets
3. Update SectionLayout component for SVG support
4. Remove legacy Swimlane files
5. Implement new content structure in each section
6. Add dummy links and callout notes
7. Test slideshow mode with new content
8. Update README with new structure

**Ready for implementation approval? 🚀**