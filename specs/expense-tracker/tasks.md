# Tasks: Expense Tracker

**Input**: Design documents from `/specs/expense-tracker/`  
**Prerequisites**: ✅ plan.md, ✅ research.md, ✅ data-model.md, ✅ contracts/  
**Branch**: `001-expense-tracker`  
**Generated**: 2025-01-03

## Execution Flow (main)
```
1. Load plan.md from feature directory
   ✓ Loaded: Next.js 15 App Router with local storage
   ✓ Tech stack: Next.js 15, React 19, TypeScript 5+, Tailwind, Zod, date-fns
2. Load optional design documents:
   ✓ data-model.md: 2 entities (Expense, Category), 4 derived types
   ✓ contracts/: 3 files (expense-actions, expense-types, storage-service)
   ✓ research.md: 6 key decisions documented
3. Generate tasks by category:
   ✓ Setup: Project init, dependencies, configuration
   ✓ Tests: Contract tests, unit tests (TDD)
   ✓ Core: Types, constants, utilities, validation
   ✓ Services: Storage service, Server Actions
   ✓ Components: UI components, feature components
   ✓ Pages: Dashboard, add expense, view all
   ✓ Integration: E2E tests, validation
4. Apply task rules:
   ✓ Different files = [P] for parallel
   ✓ Same file = sequential (no [P])
   ✓ Tests before implementation (TDD)
5. Number tasks sequentially (T001-T042)
6. Generate dependency graph
7. Create parallel execution groups
8. Validate task completeness:
   ✓ All contracts have tests
   ✓ All entities have models
   ✓ All components have implementations
9. Return: SUCCESS (42 tasks ready for execution)
```

## Task Format
- **[ID]**: Sequential task number (T001-T042)
- **[P]**: Parallel execution possible (different files, no dependencies)
- **File Path**: Exact location in project
- **Prerequisites**: Must complete before this task
- **Estimated Time**: Rough time estimate
- **Type**: Setup | Test | Implementation | Validation

---

## Phase 3.1: Project Setup

### T001: Initialize Next.js 15 Project
**Type**: Setup | **Time**: 30 min | **Prerequisites**: None

Create Next.js 15 project with App Router.

```bash
npx create-next-app@latest expense-tracker --typescript --tailwind --app --src-dir --import-alias "@/*"
```

**Deliverables**:
- Next.js 15 with App Router
- TypeScript configured
- Tailwind CSS setup
- src/ directory structure
- Runs on localhost:3000

---

### T002: Install Dependencies  
**Type**: Setup | **Time**: 15 min | **Prerequisites**: T001

```bash
npm install zod date-fns clsx tailwind-merge lucide-react
npm install -D vitest @vitejs/plugin-react jsdom
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D @playwright/test
```

---

### T003 [P]: Configure Testing Tools
**Type**: Setup | **Time**: 30 min | **Prerequisites**: T002  
**Files**: `vitest.config.ts`, `tests/setup.ts`, `playwright.config.ts`, `package.json`

Setup Vitest and Playwright configuration.

---

### T004 [P]: Enable TypeScript Strict Mode
**Type**: Setup | **Time**: 10 min | **Prerequisites**: T002  
**File**: `tsconfig.json`

Enable all strict type checking options.

---

## Phase 3.2: Types & Constants

### T005 [P]: Define TypeScript Types
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T004  
**File**: `src/lib/types/expense.ts`

10 interfaces per contracts/expense-types.md: Expense, ExpenseCategory, FormState, ActionResult, MonthSummary, CategoryBreakdown, etc.

---

### T006 [P]: Define Category Constants
**Type**: Implementation | **Time**: 10 min | **Prerequisites**: T004  
**File**: `src/lib/constants/categories.ts`

Export EXPENSE_CATEGORIES array with 10 categories.

---

## Phase 3.3: Validation & Utilities (TDD) ⚠️

### T007 [P]: Write Validation Tests
**Type**: Test (MUST FAIL) | **Time**: 30 min | **Prerequisites**: T005, T006  
**File**: `src/lib/utils/validation-utils.test.ts`

15+ test cases for Zod schemas (valid data, negative amount, future date, invalid category, etc.).

---

### T008: Implement Validation Utils
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T007 FAILING  
**File**: `src/lib/utils/validation-utils.ts`

Implement expenseSchema and expenseFormSchema with Zod.

**Validation**: T007 tests PASS ✅

---

### T009 [P]: Write Date Utils Tests
**Type**: Test (MUST FAIL) | **Time**: 20 min | **Prerequisites**: T005  
**File**: `src/lib/utils/date-utils.test.ts`

Test formatExpenseDate, getCurrentMonthBounds, isInCurrentMonth, formatMonthLabel.

---

### T010: Implement Date Utils
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T009 FAILING  
**File**: `src/lib/utils/date-utils.ts`

Implement with date-fns functions.

**Validation**: T009 tests PASS ✅

---

### T011 [P]: Write Currency Utils Tests
**Type**: Test (MUST FAIL) | **Time**: 15 min | **Prerequisites**: T005  
**File**: `src/lib/utils/currency-utils.test.ts`

Test formatCurrency, roundToCents functions.

---

### T012: Implement Currency Utils
**Type**: Implementation | **Time**: 15 min | **Prerequisites**: T011 FAILING  
**File**: `src/lib/utils/currency-utils.ts`

Implement currency formatting with Intl.NumberFormat.

**Validation**: T011 tests PASS ✅

---

### T013 [P]: Write Calculation Utils Tests
**Type**: Test (MUST FAIL) | **Time**: 25 min | **Prerequisites**: T005  
**File**: `src/lib/utils/calculation-utils.test.ts`

Test calculateMonthSummary, calculateCategoryBreakdown with mock data.

---

### T014: Implement Calculation Utils
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T013 FAILING  
**File**: `src/lib/utils/calculation-utils.ts`

Implement summary and breakdown calculations.

**Validation**: T013 tests PASS ✅

---

## Phase 3.4: Storage Service (TDD) ⚠️

### T015 [P]: Write Storage Service Contract Tests
**Type**: Test (MUST FAIL) | **Time**: 30 min | **Prerequisites**: T005, T008  
**File**: `src/lib/utils/storage-utils.test.ts`

15+ test cases per contracts/storage-service.md: load, save, remove, getCurrentMonth, clear, quota check.

---

### T016: Implement Storage Service
**Type**: Implementation | **Time**: 45 min | **Prerequisites**: T015 FAILING  
**File**: `src/lib/utils/storage-utils.ts`

Implement StorageService class with localStorage wrapper.

**Validation**: T015 tests PASS ✅

---

## Phase 3.5: Server Actions (TDD) ⚠️

### T017 [P]: Write Server Actions Contract Tests
**Type**: Test (MUST FAIL) | **Time**: 40 min | **Prerequisites**: T005, T008  
**File**: `src/lib/actions/expense-actions.test.ts`

20+ test cases per contracts/expense-actions.md: addExpense success/errors, deleteExpense validation.

---

### T018: Implement Server Actions
**Type**: Implementation | **Time**: 45 min | **Prerequisites**: T017 FAILING  
**File**: `src/lib/actions/expense-actions.ts`

Implement addExpense and deleteExpense Server Actions with 'use server'.

**Validation**: T017 tests PASS ✅

---

## Phase 3.6: UI Components (Parallel)

### T019 [P]: Button Component
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T004  
**File**: `src/components/ui/Button.tsx`

Reusable button with variants (primary, secondary, danger).

---

### T020 [P]: Input Component
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T004  
**File**: `src/components/ui/Input.tsx`

Reusable input with error states.

---

### T021 [P]: Select Component
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T004  
**File**: `src/components/ui/Select.tsx`

Reusable dropdown select.

---

### T022 [P]: Card Component
**Type**: Implementation | **Time**: 15 min | **Prerequisites**: T004  
**File**: `src/components/ui/Card.tsx`

Card container for layouts.

---

### T023 [P]: ConfirmDialog Component
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T004  
**File**: `src/components/ui/ConfirmDialog.tsx`

Modal confirmation dialog ('use client').

---

### T024 [P]: EmptyState Component
**Type**: Implementation | **Time**: 15 min | **Prerequisites**: T004  
**File**: `src/components/ui/EmptyState.tsx`

Empty state display component.

---

## Phase 3.7: Feature Components

### T025: ExpenseForm Component (Client)
**Type**: Implementation | **Time**: 60 min | **Prerequisites**: T018, T019-T021  
**File**: `src/components/features/expense-form/ExpenseForm.tsx`

Form with useFormState, Server Action integration, validation display ('use client').

---

### T026 [P]: ExpenseCard Component
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T019, T022, T023  
**File**: `src/components/features/expense-list/ExpenseCard.tsx`

Single expense item with delete button and confirmation.

---

### T027: ExpenseList Component
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T026  
**File**: `src/components/features/expense-list/ExpenseList.tsx`

List of expense cards (Server Component).

---

### T028 [P]: MonthSummary Component
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T022  
**File**: `src/components/features/dashboard/MonthSummary.tsx`

Display month totals (Server Component).

---

### T029 [P]: CategoryBreakdown Component
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T022  
**File**: `src/components/features/dashboard/CategoryBreakdown.tsx`

Category list with percentages (Server Component).

---

### T030: Dashboard Component
**Type**: Implementation | **Time**: 45 min | **Prerequisites**: T027-T029  
**File**: `src/components/features/dashboard/Dashboard.tsx`

Main dashboard composition (Server Component).

---

### T031: DashboardClient Wrapper
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T016, T030  
**File**: `src/components/features/dashboard/DashboardClient.tsx`

Client wrapper with useEffect to load localStorage ('use client').

---

## Phase 3.8: Pages (App Router)

### T032: Dashboard Page
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T031  
**File**: `src/app/page.tsx`

Main dashboard page (Server Component).

---

### T033: Add Expense Page
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T025  
**File**: `src/app/add/page.tsx`

Add expense form page.

---

### T034: View All Expenses Page
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T027  
**File**: `src/app/expenses/page.tsx`

Complete expense list page.

---

### T035: Root Layout
**Type**: Implementation | **Time**: 30 min | **Prerequisites**: T004  
**File**: `src/app/layout.tsx`

Root layout with metadata, fonts, global styles.

---

### T036 [P]: Header Component
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T019  
**File**: `src/components/layouts/Header.tsx`

App header with navigation.

---

### T037 [P]: Global Styles
**Type**: Implementation | **Time**: 20 min | **Prerequisites**: T002  
**File**: `src/app/globals.css`

Tailwind customizations and base styles.

---

## Phase 3.9: E2E Tests (Playwright)

### T038 [P]: E2E - Add Expense Flow
**Type**: Test | **Time**: 45 min | **Prerequisites**: T032-T034  
**File**: `tests/e2e/add-expense.spec.ts`

Complete add expense user flow test.

---

### T039 [P]: E2E - Delete Expense Flow
**Type**: Test | **Time**: 40 min | **Prerequisites**: T032-T034  
**File**: `tests/e2e/delete-expense.spec.ts`

Delete with confirmation flow test.

---

### T040 [P]: E2E - Dashboard Display
**Type**: Test | **Time**: 45 min | **Prerequisites**: T032-T034  
**File**: `tests/e2e/dashboard.spec.ts`

Dashboard totals and categories test.

---

## Phase 3.10: Validation & Polish

### T041: Execute Quickstart Validation
**Type**: Validation | **Time**: 60 min | **Prerequisites**: T038-T040  
**File**: `specs/expense-tracker/quickstart.md`

Execute all 21 manual validation tests:
- [ ] Empty state
- [ ] Add expense (valid)
- [ ] Validations (negative, future date, max amount)
- [ ] Multiple expenses
- [ ] Delete with confirmation
- [ ] Recent 20 limit
- [ ] Current month filter
- [ ] Currency formatting
- [ ] Data persistence
- [ ] Performance tests
- [ ] Responsive design
- [ ] Accessibility

---

### T042: Final Review & Documentation
**Type**: Polish | **Time**: 30 min | **Prerequisites**: T041  

**Tasks**:
- [ ] Update README.md with setup instructions
- [ ] Run `npm run build` - verify no errors
- [ ] Run `npm test` - all tests passing
- [ ] Run `npm run test:e2e` - E2E tests passing
- [ ] Check bundle size (should be ~110KB gzipped)
- [ ] Run Lighthouse audit (LCP <2.5s target)
- [ ] Verify TypeScript strict mode compliance
- [ ] Final code review against constitution
- [ ] Commit and tag release

---

## Dependencies Graph

```
Setup Phase:
T001 → T002 → {T003 [P], T004 [P]}

Foundation:
T004 → {T005 [P], T006 [P]}

TDD Utilities (Tests → Implementation):
T005,T006 → {T007 [P], T009 [P], T011 [P], T013 [P], T015 [P]}
T007 → T008 (Validation)
T009 → T010 (Date)
T011 → T012 (Currency)
T013 → T014 (Calculation)
T015 → T016 (Storage)

TDD Actions:
T005,T008 → T017 [P]
T017 → T018 (Server Actions)

UI Components (Parallel):
T004 → {T019-T024 [P]}

Feature Components:
T018,T019-T024 → T025 (ExpenseForm)
T019,T022,T023 → T026 [P] (ExpenseCard)
T026 → T027 (ExpenseList)
T022 → {T028 [P], T029 [P]} (Dashboard components)
T027-T029 → T030 (Dashboard)
T016,T030 → T031 (DashboardClient)

Pages:
T031 → T032 (Dashboard page)
T025 → T033 (Add page)
T027 → T034 (View all page)
T004 → T035 (Layout)
T019 → T036 [P] (Header)
T002 → T037 [P] (Styles)

E2E Tests:
T032-T034 → {T038 [P], T039 [P], T040 [P]}

Final:
T038-T040 → T041 (Quickstart)
T041 → T042 (Final review)
```

---

## Parallel Execution Groups

**Group 1: Configuration** (T003, T004) - After T002  
**Group 2: Foundation** (T005, T006) - After T004  
**Group 3: Test Files** (T007, T009, T011, T013, T015, T017) - After T005,T006  
**Group 4: UI Components** (T019-T024) - After T004  
**Group 5: Feature Parallel** (T026, T028, T029, T036, T037) - After prerequisites  
**Group 6: E2E Tests** (T038-T040) - After T032-T034

---

## Task Summary

| Phase | Tasks | Parallel | Sequential | Total Time |
|-------|-------|----------|------------|------------|
| 3.1 Setup | 4 | 2 | 2 | 1.5 hours |
| 3.2 Types | 2 | 2 | 0 | 30 min |
| 3.3 Utils (TDD) | 8 | 4 | 4 | 3 hours |
| 3.4 Storage (TDD) | 2 | 1 | 1 | 1.25 hours |
| 3.5 Actions (TDD) | 2 | 1 | 1 | 1.5 hours |
| 3.6 UI Components | 6 | 6 | 0 | 2 hours |
| 3.7 Feature Components | 7 | 3 | 4 | 4 hours |
| 3.8 Pages | 6 | 2 | 4 | 2.5 hours |
| 3.9 E2E Tests | 3 | 3 | 0 | 2 hours |
| 3.10 Polish | 2 | 0 | 2 | 1.5 hours |
| **TOTAL** | **42** | **24** | **18** | **~20-25 hours** |

---

## TDD Enforcement

**10 Test Tasks MUST FAIL before implementation**:
- T007 → T008 (Validation)
- T009 → T010 (Date Utils)
- T011 → T012 (Currency)
- T013 → T014 (Calculation)
- T015 → T016 (Storage)
- T017 → T018 (Server Actions)

**Red-Green-Refactor Cycle**:
1. ❌ Write test (MUST FAIL)
2. ✅ Implement minimum code to pass
3. 🔄 Refactor for quality
4. ✅ Verify tests still pass
5. Commit

---

## Validation Checklist

Before marking complete:
- [ ] All 10 test tasks created and failed first
- [ ] All 18 implementation tasks pass their tests
- [ ] All 24 parallel tasks truly independent
- [ ] All file paths specified exactly
- [ ] No task modifies same file as another [P] task
- [ ] All contracts have corresponding tests
- [ ] All Server Actions validated
- [ ] All components implemented
- [ ] All pages functional
- [ ] E2E tests cover critical flows
- [ ] Quickstart validates all requirements

---

**Tasks Ready**: ✅ 42 tasks generated with TDD enforcement  
**Next Step**: Begin with T001 or run `/implement`  
**Constitution Aligned**: All tasks follow Next.js 15 best practices ✅
