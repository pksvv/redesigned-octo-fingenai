Finance GenAI Strategy Portal – Business Requirements

This document captures the business requirements for the Finance GenAI
Strategy portal, based on discussions and refinements.

⸻

1. Portal Overview
	•	A React-based slideshow portal hosted on GitHub Pages.
	•	Landing page (index.jsx) introduces the Finance GenAI Strategy vision.
	•	Architecture page renders an SVG diagram generated from PlantUML swimlanes.
	•	Each swimlane is explained in a dedicated JSX slide.
	•	Additional pages show roadmap and phased adoption.

⸻

2. Landing Page (index.jsx)
	•	Landing page will serve as a vision-oriented hero section, inspired by Finance GenAI Strategy prototype.
	•	Hero section elements:
	•	Title: Finance GenAI Strategy
	•	Subtitle: Embedding Generative AI into Finance with governance, compliance, and measurable value.
	•	Call-to-action: Explore Strategy → (navigates to architecture diagram).
	•	Background: clean, enterprise-themed hero with minimalistic visual.
	•	Purpose: Convey strategy at a glance before diving into architecture details.

⸻

3. Architecture Diagram
	•	A stacked PlantUML swimlane diagram with 5 layers, converted to SVG (plantuml -tsvg Architecture.puml).
	•	Workflow:
	1.	Author diagram in .puml format.
	2.	Generate .svg using PlantUML CLI.
	3.	Import .svg into Architecture.jsx.
	4.	(Optional) If direct .puml rendering in React becomes possible, prefer that path.
	•	Swimlanes (Bottom → Up): technical foundation → business value.
	•	Swimlanes (Top → Down): business use cases pulling from infra, models, and data.
	•	Highlighted focus areas: TM1 Copilot, Conga Copilot, Oracle Assistant, Vendor Agents, GPT LLM API, Sandbox GPTs.

Swimlanes:
	1.	Presentation & Use Cases
	2.	Agents & Orchestration
	3.	Data & Integration
	4.	Model Layer
	5.	Infrastructure & Security

⸻

4. Swimlane Content

Swimlane 1: Presentation & Use Cases
	•	Efficiency: Variance Analysis, RCA (Root Cause Analysis), Automated Close
	•	Compliance: Tax Assistant, Audit Assistant
	•	Insight: F/A 2.0, Forecasting & Scenario GPTs
	•	Embedded Copilots: TM1 Copilot, Conga Copilot, Oracle Assistant

Swimlane 2: Agents & Orchestration
	•	Finance In-house Agents
	•	MCP (Model Context Protocol)
	•	AI Workflow Orchestrator
	•	A2A Protocol Server
	•	Vendor Agents
	•	Human Oversight / Control Tower

Swimlane 3: Data & Integration
	•	Data Tiers: Authoritative, Derived, Exploratory
	•	Data Intelligence: Knowledge Graphs, Self-Service RAG
	•	Integration & Control: Structured APIs/SQLs, Unstructured Data, Tools Registry, Governance & Lineage

Swimlane 4: Model Layer
	•	GPT LLM API
	•	Custom GPTs / Sandbox GPTs (non-PII, innovation funnel)
	•	Multimodal APIs (text + tables + docs + voice)
	•	Local / Regulated Models (Llama, Mistral)
	•	Role-Based Copilots (Tax GPT, Treasury GPT, FP&A GPT)
	•	Reference: ChatGPT Enterprise Terms of Use (Do/Don’t: no PII, no sharing, sandbox only)

Swimlane 5: Infrastructure & Security
	•	Hybrid Cloud + On-Prem
	•	ModelOps / AgentOps
	•	AI FinOps (TCO, ROI attribution)
	•	RiskOps (drift, hallucination logging)
	•	Observability & Monitoring
	•	Zero-Trust Security

⸻

5. Roadmap
	•	Phase 1 (0–6 months): Identify datasets, build SVG portal with swimlane slides, prioritize Quick Wins (Variance, RCA).
	•	Phase 2 (6–12 months): Launch copilots (Audit, Close), embed HITL + lineage governance.
	•	Phase 3 (12–18 months): Connect agents into ecosystem, implement FinOps + RiskOps dashboards, launch Enterprise Finance Copilot.

⸻

6. Deliverables
	•	index.jsx → Landing page (vision/hero section).
	•	Architecture.jsx → SVG diagram of stacked layers (imported from PlantUML).
	•	Swimlane1.jsx → Presentation & Use Cases slide.
	•	Swimlane2.jsx → Agents & Orchestration slide.
	•	Swimlane3.jsx → Data & Integration slide.
	•	Swimlane4.jsx → Model Layer slide (with Terms of Use reference).
	•	Swimlane5.jsx → Infrastructure & Security slide.
	•	Roadmap.jsx → Graduation funnel + phased adoption.