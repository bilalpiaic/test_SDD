
# Implementation Plan: White Primary Black Secondary Blue Text Design System

**Branch**: `002-white-primary-black` | **Date**: October 4, 2025 | **Spec**: [specs/002-white-primary-black/spec.md](spec.md)
**Input**: Feature specification from `/specs/002-white-primary-black/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from file system structure or context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Fill the Constitution Check section based on the content of the constitution document.
4. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, `GEMINI.md` for Gemini CLI, `QWEN.md` for Qwen Code or `AGENTS.md` for opencode).
7. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
Implement a comprehensive design system for the expense tracker application featuring white primary backgrounds, black secondary elements, and context-appropriate blue text (neon blue #00FFFF on black backgrounds, darker blue #003366 on white backgrounds). The system includes framer motion for background particle effects and anime.js for dynamic statistical data animations, with adaptive performance optimization and prominent visual treatment for financial amounts.

## Technical Context
**Language/Version**: TypeScript 5+ with Next.js 15 (App Router)  
**Primary Dependencies**: React 19, Tailwind CSS, Framer Motion, Anime.js, Zod for validation  
**Storage**: Client-side state management, localStorage for preferences  
**Testing**: Vitest + React Testing Library + Playwright for E2E  
**Target Platform**: Web application (responsive design for desktop/mobile)
**Project Type**: Web application (frontend with existing backend structure)  
**Performance Goals**: 60 FPS animations, adaptive performance based on device capabilities, <2.5s LCP  
**Constraints**: WCAG AA accessibility compliance, reduced motion support, battery-conscious animations  
**Scale/Scope**: Design system affecting all UI components, animation framework for data visualization

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **TypeScript-First**: All new components will use strict TypeScript with proper interfaces
- [x] **Next.js 15 Best Practices**: Using App Router, Server Components where appropriate, Client Components for animations
- [x] **Test-First Development**: Component tests for design system, animation performance tests, accessibility tests
- [x] **Performance Standards**: Adaptive animations target 60 FPS, Core Web Vitals compliance (<2.5s LCP)
- [x] **Accessibility**: WCAG AA compliance with context-appropriate colors, reduced motion support
- [x] **Clean & Modular Code**: Design system components in `components/ui/`, animation utilities in `lib/animations/`
- [x] **Security & Validation**: No security concerns for UI design system, Zod validation for animation preferences

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
expense-tracker/
├── src/
│   ├── app/                    # Next.js 15 App Router
│   │   ├── globals.css         # Updated with design system colors
│   │   └── layout.tsx          # Global layout with background animations
│   ├── components/
│   │   ├── ui/                 # Design system components
│   │   │   ├── background-animation.tsx  # Framer motion particle effects
│   │   │   ├── text.tsx        # Context-aware blue text component
│   │   │   ├── card.tsx        # White/black themed cards
│   │   │   └── button.tsx      # Styled interactive elements
│   │   └── features/           # Feature-specific components
│   │       └── dashboard/
│   │           ├── balance-display.tsx    # Prominent neon blue amounts
│   │           ├── expense-chart.tsx      # Anime.js chart animations
│   │           └── stats-counter.tsx      # Anime.js number counters
│   ├── lib/
│   │   ├── animations/         # Animation utilities
│   │   │   ├── framer-variants.ts         # Framer motion configurations
│   │   │   ├── anime-configs.ts           # Anime.js configurations
│   │   │   └── performance-adapter.ts     # Adaptive performance logic
│   │   ├── styles/             # Design system utilities
│   │   │   ├── colors.ts       # Color definitions and context logic
│   │   │   └── themes.ts       # Theme configurations
│   │   └── types/              # TypeScript definitions
│   │       ├── animations.ts   # Animation-related types
│   │       └── design-system.ts # Design system types
└── tests/
    ├── components/             # Component tests
    │   ├── ui/                 # Design system component tests
    │   └── features/           # Feature component tests
    ├── animations/             # Animation performance tests
    └── accessibility/          # A11y compliance tests
```

**Structure Decision**: Web application structure selected based on Next.js 15 App Router architecture. Design system components are organized in `components/ui/` with animation utilities in `lib/animations/` to maintain separation of concerns and reusability.

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:
   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:
   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:
   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType copilot`
     **IMPORTANT**: Execute it exactly as specified above. Do not add or remove any arguments.
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented (none required)

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*
