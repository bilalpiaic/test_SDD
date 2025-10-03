# Implementation Plan: Expense Tracker

**Branch**: `001-expense-tracker` | **Date**: 2025-01-03 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/expense-tracker/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   ✓ Spec loaded: Personal expense tracker with add/view/delete functionality
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   ✓ Project Type: Web application (Next.js 15)
   ✓ Structure Decision: Next.js App Router with src/ directory
3. Fill the Constitution Check section
   ✓ Based on Next.js 15 constitution v1.0.0
4. Evaluate Constitution Check section
   ✓ No violations detected - follows all principles
5. Execute Phase 0 → research.md
   ✓ All technical decisions documented
6. Execute Phase 1 → contracts, data-model.md, quickstart.md
   ✓ Design documents created
7. Re-evaluate Constitution Check section
   ✓ Post-design check passed
8. Plan Phase 2 → Describe task generation approach
   ✓ Task strategy documented
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 9. Phase 2 is executed by /tasks command.

## Summary

Build a personal expense tracking web application using Next.js 15 with App Router. Users can add, view, and delete expenses with amount, date, category, and description. Dashboard shows recent 20 expenses and current month totals by category with percentages. Data persists in browser local storage (no authentication, single device). Uses Server Components for performance, Server Actions for mutations, and client-side state management for real-time updates.

**Technical Approach**: Next.js 15 App Router + TypeScript + Tailwind CSS + Zod validation + Local Storage API + Server Actions for form handling.

## Technical Context

**Language/Version**: TypeScript 5+ with Next.js 15.0+  
**Primary Dependencies**: 
- Next.js 15 (App Router, Server Actions, Server Components)
- React 19 (for client components, hooks)
- Tailwind CSS 4 (styling)
- Zod 3.x (validation and type inference)
- date-fns 3.x (date formatting and manipulation)

**Storage**: Browser Local Storage API (5-10MB limit, single device)  
**Testing**: 
- Vitest (unit tests for utilities, hooks, validation)
- React Testing Library (component tests)
- Playwright (E2E tests for critical flows)

**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge - last 2 versions)  
**Project Type**: Web application (Next.js single repo with App Router)  
**Performance Goals**: 
- Initial page load: <2 seconds (LCP <2.5s)
- Server Action response: <500ms
- Dashboard calculations: <500ms for 1000+ expenses
- Client-side navigation: <100ms (FID)

**Constraints**: 
- No backend API (local storage only)
- No authentication/authorization
- Single device (no sync)
- Current month calculations only
- Maximum 1000 expenses performant rendering

**Scale/Scope**: 
- Single user personal tracker
- ~8 pages/routes (dashboard, add, view all)
- ~15 React components
- ~5 Server Actions
- ~10 utility functions
- 30 functional requirements

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Clean & Modular Code ✅
- **Single Responsibility**: Each component handles one UI concern (ExpenseForm, ExpenseList, Dashboard)
- **File Structure**: Following Next.js 15 conventions with src/app, src/components, src/lib
- **Clear Naming**: Descriptive names (addExpense, calculateCategoryTotals, ExpenseCard)
- **Small Functions**: Utility functions <50 lines, components focused

### II. Next.js 15 Best Practices ✅
- **App Router**: Using app/ directory (not pages/)
- **Server Components**: Default for all components, client only for interactivity
- **Server Actions**: Form submissions and mutations via Server Actions
- **Data Fetching**: Load from local storage on server (SSR), sync to client
- **Performance**: Image optimization with next/image, font optimization with next/font
- **Route Groups**: Using (dashboard) group for shared layout

### III. TypeScript-First ✅
- **Strict Mode**: Enabled in tsconfig.json
- **Type Safety**: Interfaces for Expense, Category, FormState
- **Zod Integration**: Runtime validation with type inference
- **No Implicit Any**: All functions and data typed

### IV. Test-First Development ✅
- **TDD Workflow**: Tests written before implementation
- **Coverage Target**: 80% minimum for utils and actions
- **Test Categories**: Unit (utils), Component (RTL), Integration (Server Actions), E2E (Playwright)
- **Co-located**: Tests next to source files

### V. Security & Data Validation ✅
- **Server-Side Validation**: All Server Actions validate with Zod
- **Input Sanitization**: Amount formatting, date validation, category whitelisting
- **XSS Prevention**: React's automatic escaping, no dangerouslySetInnerHTML
- **CSRF**: Next.js built-in Server Action CSRF protection

### VI. Performance Standards ✅
- **Core Web Vitals**: Target LCP <2.5s, FID <100ms, CLS <0.1
- **Bundle Size**: Code splitting with dynamic imports for heavy components
- **Calculations**: Memoized totals and percentages
- **Local Storage**: Efficient read/write, debounced saves

### VII. Accessibility ✅
- **Semantic HTML**: <button>, <form>, <main>, <nav>
- **ARIA Labels**: All interactive elements labeled
- **Keyboard Navigation**: Full keyboard support for forms and actions
- **Focus Management**: Proper focus states and tab order
- **Screen Reader**: Announce additions/deletions

**Gate Status**: ✅ PASS - No constitution violations

## Project Structure

### Documentation (this feature)
```
specs/expense-tracker/
├── plan.md              # This file (/plan command output)
├── spec.md              # Feature specification (completed)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
│   ├── expense-actions.md      # Server Actions contract
│   ├── expense-types.md        # TypeScript types contract
│   └── storage-service.md      # Storage interface contract
├── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
└── prompts/             # PHR records
    ├── PHR-0002.prompt.md
    └── PHR-0003.prompt.md
```

### Source Code (repository root)
```
src/
├── app/                           # Next.js 15 App Router
│   ├── layout.tsx                 # Root layout (fonts, metadata)
│   ├── page.tsx                   # Dashboard (Server Component)
│   ├── globals.css                # Global styles (Tailwind)
│   ├── add/
│   │   └── page.tsx               # Add expense page
│   ├── expenses/
│   │   └── page.tsx               # View all expenses page
│   └── api/                       # API routes (if needed)
│       └── health/
│           └── route.ts           # Health check
│
├── components/
│   ├── ui/                        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── ConfirmDialog.tsx
│   │   └── EmptyState.tsx
│   ├── features/                  # Feature-specific components
│   │   ├── expense-form/
│   │   │   ├── ExpenseForm.tsx    # Client Component (form interactivity)
│   │   │   └── ExpenseForm.test.tsx
│   │   ├── expense-list/
│   │   │   ├── ExpenseList.tsx    # Server Component
│   │   │   ├── ExpenseCard.tsx    # Expense item display
│   │   │   └── ExpenseList.test.tsx
│   │   └── dashboard/
│   │       ├── Dashboard.tsx       # Server Component
│   │       ├── MonthSummary.tsx    # Totals display
│   │       ├── CategoryBreakdown.tsx  # Category list
│   │       └── Dashboard.test.tsx
│   └── layouts/
│       ├── Header.tsx              # App header
│       └── Footer.tsx              # App footer
│
├── lib/
│   ├── actions/                   # Server Actions
│   │   ├── expense-actions.ts     # addExpense, deleteExpense
│   │   └── expense-actions.test.ts
│   ├── hooks/                     # Custom React hooks
│   │   ├── useLocalStorage.ts     # Client-side storage hook
│   │   └── useExpenses.ts         # Expense management hook
│   ├── utils/                     # Utility functions
│   │   ├── date-utils.ts          # Date formatting, current month
│   │   ├── currency-utils.ts      # Format amounts
│   │   ├── calculation-utils.ts   # Totals, percentages
│   │   ├── validation-utils.ts    # Zod schemas
│   │   └── storage-utils.ts       # Local storage wrapper
│   ├── types/                     # TypeScript types
│   │   ├── expense.ts             # Expense, Category interfaces
│   │   └── common.ts              # Shared types
│   └── constants/
│       └── categories.ts          # Predefined category list
│
├── server/                        # Server-side logic
│   ├── services/
│   │   ├── expense-service.ts     # Business logic (validation, calculations)
│   │   └── storage-service.ts     # Storage abstraction (local storage interface)
│   └── validators/
│       └── expense-validator.ts   # Server-side Zod schemas
│
└── config/
    └── site.ts                    # Site metadata, constants

tests/
├── e2e/                           # Playwright E2E tests
│   ├── add-expense.spec.ts
│   ├── delete-expense.spec.ts
│   └── dashboard.spec.ts
└── setup.ts                       # Test setup and utilities

public/
├── favicon.ico
└── images/                        # Static images

.
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config (strict mode)
├── tailwind.config.ts             # Tailwind configuration
├── next.config.js                 # Next.js configuration
├── vitest.config.ts               # Vitest test config
├── playwright.config.ts           # Playwright E2E config
├── .eslintrc.json                 # ESLint rules
├── .prettierrc                    # Prettier formatting
└── README.md                      # Project documentation
```

**Structure Decision**: Next.js 15 App Router with src/ directory organization. Using standard Next.js conventions with separation of concerns: app/ for routes, components/ for UI, lib/ for client utilities, and server/ for server-side business logic. This structure aligns with Next.js 15 best practices and the project constitution.

## Phase 0: Outline & Research

### Research Tasks

1. **Next.js 15 App Router with Local Storage**
   - Challenge: Server Components can't directly access browser APIs
   - Research: Patterns for server/client data synchronization with local storage

2. **Server Actions with Client-Side Storage**
   - Challenge: Server Actions typically work with databases, not browser storage
   - Research: Best practices for Server Actions that trigger client-side storage updates

3. **Current Month Calculation Logic**
   - Challenge: Month boundaries, timezone handling
   - Research: Reliable date math with date-fns

4. **Local Storage Performance with 1000+ Records**
   - Challenge: JSON parsing performance, storage limits
   - Research: Optimization strategies, data structure design

5. **Form Validation Flow (Server + Client)**
   - Challenge: Duplicate validation or single source of truth
   - Research: Zod schema sharing between server and client

### Research Findings (documented in research.md)

**Decision 1: Hybrid Storage Architecture**
- **Chosen**: Server Actions write to client via cookies/headers, client syncs to localStorage
- **Rationale**: Server Actions can set cookies or return data that client components store locally. Maintains Next.js patterns while using local storage.
- **Alternatives Considered**: 
  - Pure client-side (loses Server Component benefits)
  - API routes (unnecessary complexity)
  - **Selected Approach**: Use Server Actions for validation/business logic, return data to client, client manages localStorage directly

**Decision 2: Data Flow Pattern**
- **Chosen**: Server Component reads from localStorage via client-side hydration prop
- **Rationale**: Initial render shows empty state, client hydrates with localStorage data, Server Actions mutate and return updated state
- **Pattern**:
  ```
  Server Component → Client wrapper with useEffect → Read localStorage → Render
  User action → Server Action (validate) → Return result → Client updates localStorage
  ```

**Decision 3: Date Handling**
- **Chosen**: date-fns with explicit timezone handling (user's local timezone)
- **Functions**: 
  - `startOfMonth()` - First day of current month
  - `endOfMonth()` - Last day of current month
  - `isWithinInterval()` - Check if expense in current month
  - `formatRelative()` - "Today", "Yesterday"
  - `format()` - MM/DD/YYYY for older dates

**Decision 4: Storage Optimization**
- **Chosen**: Single localStorage key with JSON array, indexed by ID
- **Structure**: `expenses_v1: Expense[]` with unique ID per expense
- **Optimization**: 
  - Parse once on load, keep in memory
  - Debounce writes (300ms) to avoid excessive JSON.stringify
  - Validate storage quota before write
- **Data Structure**: Array of expense objects (simple, efficient for <10k records)

**Decision 5: Validation Strategy**
- **Chosen**: Single Zod schema shared between server and client
- **Location**: `src/lib/utils/validation-utils.ts`
- **Usage**: 
  - Server Actions: Validate before returning success
  - Client forms: Real-time validation with same schema
  - Type inference: `z.infer<typeof expenseSchema>` for TypeScript types
- **Benefits**: Single source of truth, consistent errors, type safety

**Decision 6: Category Management**
- **Chosen**: Const array exported from `src/lib/constants/categories.ts`
- **Categories**: 
  ```ts
  export const EXPENSE_CATEGORIES = [
    'Groceries', 'Dining Out', 'Transportation', 'Utilities',
    'Entertainment', 'Healthcare', 'Shopping', 'Personal Care', 
    'Bills', 'Other'
  ] as const;
  ```
- **Type Safety**: Use TypeScript const assertion for literal types

**Output**: ✅ research.md created with all decisions documented

## Phase 1: Design & Contracts

### 1. Data Model (data-model.md)

**Entities**:

#### Expense
```typescript
interface Expense {
  id: string;              // UUID v4
  amount: number;          // Positive number, 2 decimal places
  date: Date;              // ISO 8601 string when serialized
  category: ExpenseCategory; // One of predefined categories
  description: string;     // Optional, max 500 chars
  createdAt: Date;         // Timestamp of creation
}
```

**Validation Rules**:
- `id`: Required, unique UUID
- `amount`: Required, >0, ≤999999.99, exactly 2 decimals
- `date`: Required, valid date, today or past only
- `category`: Required, must be in EXPENSE_CATEGORIES array
- `description`: Optional, max 500 characters
- `createdAt`: Auto-generated on creation

**Relationships**: None (flat structure, no foreign keys)

**State Transitions**: Immutable - expenses can only be created or deleted, not modified

#### Category (Type Only)
```typescript
type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
// Union: 'Groceries' | 'Dining Out' | 'Transportation' | ...
```

**Derived Data Structures**:

```typescript
interface MonthSummary {
  totalAmount: number;
  totalCount: number;
  categoryBreakdown: CategoryBreakdown[];
}

interface CategoryBreakdown {
  category: ExpenseCategory;
  amount: number;
  percentage: number;  // 0-100
  count: number;
}

interface StorageData {
  version: string;      // Schema version for migrations
  expenses: Expense[];
}
```

### 2. API Contracts (contracts/)

#### Server Actions Contract (contracts/expense-actions.md)

```typescript
// Action: Add Expense
export async function addExpense(
  prevState: FormState,
  formData: FormData
): Promise<FormState>

Input (FormData):
  - amount: string (e.g., "45.99")
  - date: string (YYYY-MM-DD from date input)
  - category: string (one of EXPENSE_CATEGORIES)
  - description?: string (optional)

Output (FormState):
  Success: { 
    success: true, 
    data: Expense,
    message: "Expense added successfully"
  }
  Error: { 
    success: false, 
    errors: { 
      amount?: string[],
      date?: string[],
      category?: string[],
      description?: string[]
    },
    message: "Validation failed"
  }

Validation:
  ✓ Amount > 0 and ≤ 999,999.99
  ✓ Date is valid and not in future
  ✓ Category is in allowed list
  ✓ Description ≤ 500 chars if provided

Side Effects:
  - None (client handles localStorage)
  - Returns data for client to store

---

// Action: Delete Expense
export async function deleteExpense(
  expenseId: string
): Promise<ActionResult>

Input:
  - expenseId: string (UUID)

Output (ActionResult):
  Success: { 
    success: true, 
    message: "Expense deleted successfully"
  }
  Error: { 
    success: false, 
    error: "Expense not found" | "Invalid ID"
  }

Validation:
  ✓ ID is valid UUID format
  ✓ Expense exists (client verifies)

Side Effects:
  - None (client handles localStorage removal)
  - Returns success for client to proceed
```

#### Type Contracts (contracts/expense-types.md)

```typescript
// Core Types
export interface Expense { /* defined above */ }
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];

// Form Types
export interface ExpenseFormData {
  amount: string;
  date: string;
  category: ExpenseCategory;
  description: string;
}

export interface FormState {
  success: boolean;
  data?: Expense;
  errors?: {
    amount?: string[];
    date?: string[];
    category?: string[];
    description?: string[];
  };
  message?: string;
}

// Action Result Types
export type ActionResult = 
  | { success: true; message: string }
  | { success: false; error: string };

// Display Types
export interface DashboardData {
  recentExpenses: Expense[];
  monthSummary: MonthSummary;
  hasMore: boolean;
}
```

#### Storage Service Contract (contracts/storage-service.md)

```typescript
// Client-side service for localStorage operations

export interface StorageService {
  // Load all expenses
  loadExpenses(): Expense[];
  
  // Save expense (add to array)
  saveExpense(expense: Expense): void;
  
  // Remove expense by ID
  removeExpense(id: string): boolean;
  
  // Get expenses for current month
  getCurrentMonthExpenses(): Expense[];
  
  // Clear all data (for testing)
  clearAll(): void;
  
  // Check storage quota
  hasStorageQuota(dataSize: number): boolean;
}

Implementation Notes:
- Key: 'expense_tracker_v1'
- Format: JSON.stringify(StorageData)
- Error handling: Try/catch for quota, parse errors
- Validation: Zod schema on load to ensure data integrity
```

### 3. Contract Tests

Contract tests created in `/tests/contract/` (failing tests, no implementation):

```typescript
// tests/contract/expense-actions.contract.test.ts
describe('addExpense Server Action Contract', () => {
  it('should return success with valid expense data', async () => {
    const formData = new FormData();
    formData.set('amount', '45.99');
    formData.set('date', '2025-01-03');
    formData.set('category', 'Groceries');
    formData.set('description', 'Weekly shopping');
    
    const result = await addExpense({ success: false }, formData);
    
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data?.amount).toBe(45.99);
  });
  
  it('should return validation errors for invalid amount', async () => {
    const formData = new FormData();
    formData.set('amount', '-10');
    // ... other fields
    
    const result = await addExpense({ success: false }, formData);
    
    expect(result.success).toBe(false);
    expect(result.errors?.amount).toBeDefined();
  });
  
  // ... more contract tests
});

// tests/contract/storage-service.contract.test.ts
describe('StorageService Contract', () => {
  it('should save and load expenses', () => {
    const service = new StorageService();
    const expense: Expense = createMockExpense();
    
    service.saveExpense(expense);
    const loaded = service.loadExpenses();
    
    expect(loaded).toContainEqual(expense);
  });
  
  // ... more contract tests
});
```

### 4. Integration Test Scenarios (from user stories)

```typescript
// tests/integration/add-expense.integration.test.ts
describe('Add Expense Flow', () => {
  it('should add expense and display in recent list', async () => {
    // Story: User adds $45.99 grocery expense
    // 1. Navigate to add page
    // 2. Fill form with valid data
    // 3. Submit form
    // 4. Verify success message
    // 5. Verify expense appears in dashboard
    // 6. Verify totals updated
  });
});

// tests/integration/delete-expense.integration.test.ts
describe('Delete Expense Flow', () => {
  it('should show confirmation and delete expense', async () => {
    // Story: User deletes an expense
    // 1. Navigate to dashboard with expenses
    // 2. Click delete on expense
    // 3. Verify confirmation dialog appears
    // 4. Confirm deletion
    // 5. Verify expense removed from list
    // 6. Verify totals recalculated
  });
});

// tests/integration/dashboard.integration.test.ts
describe('Dashboard Display', () => {
  it('should display current month totals and breakdown', async () => {
    // Story: User views spending summary
    // 1. Pre-populate with test expenses
    // 2. Navigate to dashboard
    // 3. Verify recent 20 expenses shown
    // 4. Verify current month total
    // 5. Verify category breakdown with percentages
    // 6. Verify "View All" button present
  });
});
```

### 5. Quickstart Validation (quickstart.md)

Created `specs/expense-tracker/quickstart.md` with step-by-step validation:

```markdown
# Expense Tracker Quickstart Validation

## Prerequisites
- Node.js 18+ installed
- npm or pnpm installed

## Setup (2 minutes)
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open http://localhost:3000

## Validation Steps (5 minutes)

### Test 1: Add Expense ✓
1. Click "Add Expense" button on dashboard
2. Enter amount: 45.99
3. Select date: Today
4. Select category: "Groceries"
5. Enter description: "Weekly shopping"
6. Click "Add Expense"
7. **Expected**: Success message, redirect to dashboard, expense appears

### Test 2: View Dashboard ✓
1. Dashboard should show:
   - Recent expense just added
   - Total for current month: $45.99
   - Expenses count: 1
   - Category breakdown: Groceries $45.99 (100%)

### Test 3: Delete Expense ✓
1. Click "Delete" button on expense
2. **Expected**: Confirmation dialog appears
3. Click "Confirm"
4. **Expected**: Expense removed, totals recalculated to $0.00

### Test 4: Empty State ✓
1. With no expenses, dashboard shows:
   - Empty state message
   - "Add Your First Expense" button
   - Total: $0.00

### Test 5: Multiple Expenses ✓
1. Add 5 expenses in different categories
2. **Expected**: 
   - All appear in recent list
   - Category breakdown shows multiple categories
   - Percentages add up to 100%

## Performance Validation
- Dashboard load: <2 seconds ✓
- Form submission: <500ms ✓
- Delete action: <500ms ✓

## Browser Compatibility
Test in: Chrome, Firefox, Safari, Edge
```

### 6. Agent Context Update

Execute the update script:
```powershell
.\.specify\scripts\powershell\update-agent-context.ps1 -AgentType copilot
```

This will update `.github/copilot-instructions.md` with:
- New tech: Next.js 15 App Router, Server Actions, Local Storage
- Project structure overview
- Recent changes: Expense tracker architecture
- Constitutional principles reference

**Output**: 
- ✅ data-model.md created
- ✅ contracts/ directory with 3 contract files
- ✅ Contract tests created (failing)
- ✅ Integration test scenarios defined
- ✅ quickstart.md created
- ✅ Agent context updated

## Phase 2: Task Planning Approach

*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:

1. **Load Template**: Use `.specify/templates/tasks-template.md`

2. **Generate from Contracts**:
   - Each contract → contract test task [P]
   - expense-actions.md → "Write contract tests for Server Actions"
   - expense-types.md → "Define TypeScript interfaces and types"
   - storage-service.md → "Implement localStorage service with tests"

3. **Generate from Data Model**:
   - Expense entity → "Create Expense type and validation schema"
   - Category type → "Define category constants and type"
   - Derived types → "Create summary and breakdown types"

4. **Generate from User Stories** (spec.md scenarios):
   - Scenario 1 → "Integration test: Add expense flow"
   - Scenario 2 → "Integration test: View dashboard"
   - Scenario 3 → "Integration test: Delete expense"
   - Scenario 4 → "Integration test: Dashboard summaries"

5. **Generate Implementation Tasks** (TDD order):
   - Utilities first (date, currency, calculations)
   - Services (storage, validation)
   - Server Actions (add, delete)
   - UI Components (form, list, dashboard)
   - Pages (dashboard, add, view all)

**Ordering Strategy**:
- **TDD Order**: Test tasks before implementation tasks
- **Dependency Order**: 
  1. Types and constants [P]
  2. Validation schemas [P]
  3. Utility functions [P]
  4. Storage service
  5. Server Actions
  6. UI components (independent components in parallel)
  7. Pages (compose components)
  8. E2E tests (validate complete flows)

**Parallel Execution Markers [P]**:
- All utility function tasks can run in parallel
- Independent component tasks can run in parallel
- Contract test tasks can run in parallel

**Estimated Output**: 
- ~35-40 numbered tasks
- ~15 test tasks (contract, unit, integration)
- ~20 implementation tasks
- ~5 E2E validation tasks

**Task Categories**:
- [TEST] Contract and unit tests
- [IMPL] Implementation tasks
- [E2E] End-to-end validation
- [DOC] Documentation updates

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation

*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following TDD and constitutional principles)  
**Phase 5**: Validation (run all tests, execute quickstart.md, performance benchmarks)

**Implementation Notes for Phase 4**:
- Follow strict TDD: Red (write test) → Green (minimal implementation) → Refactor
- Run ESLint and Prettier before each commit
- Verify TypeScript strict mode compliance
- Test in multiple browsers
- Validate Core Web Vitals with Lighthouse

## Complexity Tracking

*No violations to report - architecture aligns with constitution*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None      | -          | -                                   |

**Complexity Justifications**:
- **Server folder in src/**: Needed to separate server-side business logic from client code while maintaining Next.js conventions
- **Hybrid Storage Pattern**: Necessary to use Server Actions (preferred Next.js pattern) while storing data client-side (requirement)

Both decisions follow Next.js best practices and maintain clean architecture.

## Progress Tracking

*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command - NEXT STEP)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented (none)

**Design Artifacts Created**:
- [x] research.md (6 key decisions documented)
- [x] data-model.md (2 entities, 4 derived types)
- [x] contracts/expense-actions.md (2 Server Actions)
- [x] contracts/expense-types.md (8 TypeScript interfaces)
- [x] contracts/storage-service.md (6 methods)
- [x] Contract tests (failing, TDD ready)
- [x] quickstart.md (5 validation tests)
- [x] Agent context updated

**Ready for Next Command**: ✅ `/tasks`

---

*Based on Next.js 15 Project Constitution v1.0.0 - See `/docs/constitution.md`*
