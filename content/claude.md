

Claude.md - Finance GenAI Strategy Portal Guide

Purpose: Strategic coding playbook for building the Finance GenAI
Strategy portal — combining business vision with technical
implementation.

⸻

1. Design & Visual Guidelines
	•	Background: Use Amex DSL darkest blue as the primary background color.
	•	Fonts: System fonts only (no external downloads, firewall restrictions). Suggested: sans-serif, serif, monospace (standard fallbacks).
	•	Style Inspiration: Clean hero look, similar to OpenAI landing page.
	•	Layout: Minimalist, centered hero section with call-to-actions, followed by grid/column layout for features.
	•	Color Palette:
	•	Background: Darkest Blue (Amex DSL)
	•	Highlights: Indigo, Green, Purple accents (for ROI, efficiency, architecture details)
	•	Text: White/Light Gray for readability

⸻

2. Structure Requirements

2.1 Document Organization
	•	Modular sections: Each numbered section is self-contained.
	•	Cross-references: Link business requirements to code components.
	•	Scalable architecture: Easy to extend with more slides, sections, or components.
	•	Clear ownership: Every component has a designated maintainer.

2.2 Component Separation Rules – Best Practices
	•	Size & Responsibility
• ≤300–400 lines per file → beyond that, refactor.
• 1 component = 1 responsibility (UI, state, or layout — never mix all three).
• Avoid “God components” (routing + state + UI together).
	•	Separation of Concerns
• Containers vs Presentational Components.
• Container components: Handle state, navigation, orchestration.
• Presentational components: Pure UI, props-driven, no business logic.
• Business content in .md or separate content files — never hardcoded inside JSX.
• Example: strategy.md → imported into StrategySlide.jsx.

2.3 Navigation Structure – Best Practices (Slideshow Portal)
	1.	Linear Flow First
• Default navigation: left/right arrows (desktop) or swipe (mobile).
• Guide the user through a clear storyline (Slide 1 → Slide 2 → Slide 3).
	2.	Quick Jump Options
• With 5–6 slides, include a progress indicator (dots or thumbnails).
• Allow direct navigation to any slide if needed.
	3.	Consistent Controls
• Keep “Next/Previous” buttons, arrows, or gestures in fixed positions.
• Use universal, recognizable icons.
	4.	Context Awareness
• Show slide status (e.g., “Slide 3 of 6” or highlighted dot).
	5.	Minimal Distraction
• No sidebars or menus inside slideshow.
• Focus only on content + navigation.
	6.	Exit to Portal
• Provide “Exit Slideshow / Back to Portal” option.
• Easy return path to main portal pages is mandatory.

⸻

3. Deployment-First

3.1 Primary Goal
	•	Working prototype accessible on GitHub Pages.
	•	Live demo prioritized over perfect documentation.
	•	All features must load without external dependencies.
	•	Must comply with Amex enterprise environment standards.
	•	Slides should load instantly from local .md or JSON (no backend calls for demo).

3.2 Environment Setup
	•	Install gh-pages package.
	•	In package.json:
	•	"homepage": "https://yourusername.github.io/finance-genai-portal"
	•	"scripts": { "deploy": "gh-pages -d build" }
	•	Run npm run build then npm run deploy.

3.3 Compliance Requirements
	•	No external fonts → system fonts only.
	•	No CDN dependencies → bundle assets locally.
	•	Tailwind utility classes → approved styling only.
	•	Audit-ready → all business claims traceable to requirements.

⸻

4. Core Principles

4.1 Prebuilt Components
	•	<InfoCard variant="strategy" />
	•	<SectionHeader title="Vision" highlight={true} />
	•	<FlowDiagram activeStep="copilot" />
	•	<MetricCard value="50-90%" label="Cycle Time Reduction" />
	•	<SlideWrapper title="Phase 1" content={<Markdown file="phase1.md" />} />

Reuse Pattern: All slides follow the same visual language.

4.3 State Management
	•	Track current slide with currentSlide.
	•	Reset slideshow state when restarting.
	•	Separate navigation state from data state.

⸻

4.4 Architecture Diagrams (PlantUML → SVG)
	•	All architecture diagrams will be authored in PlantUML (.puml).
	•	Use swimlane diagrams for layered architecture (data → models → agents → UI).
	•	Convert .puml to .svg using:
plantuml -tsvg Architecture.puml
	•	Import the generated .svg inside Architecture.jsx.
	•	If direct .puml rendering becomes possible in React, prefer that (to avoid conversion).

⸻

5. Tool Usage

5.1 Streaming
	•	Progressive rendering with shimmer loaders.
	•	Slide content may stream in incrementally.

5.2 Interrupts
	•	User cancellation resets both LLM responses and slide transitions.

5.3 Validation
	•	Validate dataset + delivery type before advancing slides.

5.4 Error Management
	•	Wrap slideshow in ErrorBoundary.
	•	Always show refresh/retry option.

⸻

6. Best Practices
	•	Visual Hierarchy
	•	Strategic content → Indigo/Navy
	•	Financial metrics → Green
	•	Technical layers → Purple/Blue
	•	Risks/Warnings → Amber/Red
	•	Content Strategy → Business copy in .md files.
	•	Slideshow Guidelines
	•	≤6 slides per deck.
	•	One main idea per slide.
	•	Progress indicator visible on each slide.
	•	Mobile responsive + swipe navigation.
	•	Always include “Exit Slideshow / Back to Portal”.

⸻

7. Coding Standards

7.1 Styling Rules
	•	✅ Tailwind utilities only.
	•	❌ No inline styles.

7.2 Component Template
	•	Each slide uses <SlideWrapper>.
	•	Keep under ~100 lines per slide.

7.3 File Organization

src/
├── components/
│   ├── index.jsx           (Landing page / hero)
│   ├── Architecture.jsx    (Stacked layer diagram, imports SVG)
│   ├── Swimlane1.jsx       (Presentation & Use Cases)
│   ├── Swimlane2.jsx       (Agents & Orchestration)
│   ├── Swimlane3.jsx       (Data & Integration)
│   ├── Swimlane4.jsx       (Model Layer + Terms of Use)
│   ├── Swimlane5.jsx       (Infrastructure & Security)
│   ├── Roadmap.jsx         (Graduation funnel + adoption phases)
│   └── shared/             (common UI blocks)
├── content/
│   ├── strategy.md
│   └── roadmap.md
└── assets/
    └── diagrams/
        ├── Architecture.puml
        └── Architecture.svg


⸻

8. Appendix: Strategy Mapping
	•	Vision & Roadmap: Copilots → Agents → Ecosystem (0–18 months).
	•	Priority Use Cases: Controllers Copilot, Tax Audit Agent, Treasury Copilot, Reconciliation Agent.
	•	Success Metrics: cycle time reduction, audit readiness, strategic focus.
	•	ERP Integration: Oracle Cloud alignment, gap analysis, SI partnerships.
	•	Slide Mapping: each major strategy step maps 1:1 to a slide.

⸻

Quick Reference

Component Responsibilities
	•	index.jsx → Landing page (vision/hero section)
	•	Architecture.jsx → Imports SVG generated from PlantUML swimlane diagram
	•	Swimlane1.jsx → Presentation & Use Cases slide
	•	Swimlane2.jsx → Agents & Orchestration slide
	•	Swimlane3.jsx → Data & Integration slide
	•	Swimlane4.jsx → Model Layer slide (with Terms of Use reference)
	•	Swimlane5.jsx → Infrastructure & Security slide
	•	Roadmap.jsx → Graduation funnel + phased adoption

Visual Hierarchy Guidelines
	•	Headings: H1 (section), H2 (slide titles), H3 (supporting points)
	•	Color Use: Indigo/Navy for strategy, Green for ROI, Purple/Blue for tech, Amber/Red for risks
	•	Spacing: generous white space, consistent margins/padding
	•	Typography: system fonts, 2 sizes per slide max, no italics/light weights
	•	Focus per Slide: one idea, minimal icons, clear progress indicator

Deployment Checklist
	•	No external fonts
	•	Local assets only
	•	GitHub Pages configured
	•	Mobile responsive + swipe tested
	•	Progress indicator visible
	•	Error boundaries added
	•	Audit trails referenced
	•	.puml → .svg conversion verified
