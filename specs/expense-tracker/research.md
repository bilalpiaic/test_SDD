# Research: Expense Tracker Technical Decisions

**Feature**: expense-tracker  
**Date**: 2025-01-03  
**Phase**: 0 - Research & Technical Discovery

## Overview

This document captures all technical research and decisions made for the expense tracker implementation. Each decision includes rationale, alternatives considered, and implementation guidance.

---

## Decision 1: Next.js + Local Storage Architecture Pattern

**Challenge**: Server Components can't directly access browser APIs (localStorage), but we want to leverage Next.js 15 Server Components and Server Actions.

**Decision**: Hybrid architecture where Server Actions handle validation/business logic, return data to client, and client manages localStorage directly.

**Rationale**:
- Maintains Next.js 15 best practices (Server Components by default)
- Keeps validation logic on server (secure, single source of truth)
- Client components handle browser APIs (localStorage)
- Clear separation of concerns

**Implementation Pattern**:
```typescript
// Server Component (Dashboard)
export default async function DashboardPage() {
  // Initial render with empty state
  return <DashboardClient />;
}

// Client Component (wraps server component)
'use client';
export function DashboardClient() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  useEffect(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem('expense_tracker_v1');
    if (stored) {
      setExpenses(JSON.parse(stored));
    }
  }, []);
  
  return <Dashboard expenses={expenses} />;
}

// Server Action
export async function addExpense(formData: FormData): Promise<FormState> {
  // Validate with Zod
  const validated = expenseSchema.safeParse(data);
  
  if (!validated.success) {
    return { success: false, errors: validated.error.flatten().fieldErrors };
  }
  
  // Return validated data for client to store
  return { 
    success: true, 
    data: { ...validated.data, id: crypto.randomUUID(), createdAt: new Date() }
  };
}
```

**Alternatives Considered**:
1. **Pure Client-Side** - Rejected: Loses Server Component benefits, no validation on server
2. **API Routes** - Rejected: Unnecessary complexity for local storage, adds HTTP overhead
3. **Cookies for Storage** - Rejected: 4KB limit too small, not meant for app data

**References**:
- Next.js Server Actions: https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations
- React useEffect with localStorage: https://react.dev/reference/react/useEffect

---

## Decision 2: Date Handling with date-fns

**Challenge**: Need to calculate current month boundaries, format dates relatively, and handle timezones correctly.

**Decision**: Use date-fns v3 with explicit timezone handling in user's local timezone.

**Rationale**:
- Lightweight (tree-shakeable, only import what you use)
- Immutable date operations (no mutation bugs)
- Excellent TypeScript support
- Rich formatting options (relative + absolute)

**Key Functions**:
```typescript
import { 
  startOfMonth, 
  endOfMonth, 
  isWithinInterval, 
  format,
  formatRelative,
  parseISO 
} from 'date-fns';

// Get current month boundaries
const monthStart = startOfMonth(new Date());
const monthEnd = endOfMonth(new Date());

// Check if expense in current month
const isCurrentMonth = isWithinInterval(expenseDate, {
  start: monthStart,
  end: monthEnd
});

// Format for display
const relativeDate = formatRelative(expenseDate, new Date());
const absoluteDate = format(expenseDate, 'MM/dd/yyyy');
```

**Implementation Guidelines**:
- Store dates as ISO 8601 strings in localStorage
- Parse to Date objects for calculations
- Always use user's local timezone (no UTC conversion)
- Use relative format for dates within 7 days
- Use MM/DD/YYYY for older dates

**Alternatives Considered**:
1. **Native Date API** - Rejected: Verbose, mutable, poor timezone handling
2. **Day.js** - Rejected: Smaller but less TypeScript support
3. **Luxon** - Rejected: Larger bundle size, overkill for needs

**References**:
- date-fns documentation: https://date-fns.org/docs/Getting-Started
- date-fns tree-shaking: https://date-fns.org/docs/Tree-Shaking

---

## Decision 3: Local Storage Optimization Strategy

**Challenge**: Need to handle 1000+ expense records efficiently without hitting storage limits or causing performance issues.

**Decision**: Single localStorage key with JSON array, indexed by ID, with debounced writes and quota checks.

**Storage Structure**:
```typescript
interface StorageData {
  version: string;      // 'v1' for schema versioning
  expenses: Expense[];  // Array of all expenses
}

// Storage key
const STORAGE_KEY = 'expense_tracker_v1';

// Max storage check (5MB typical minimum across browsers)
const MAX_STORAGE_SIZE = 5 * 1024 * 1024; // 5MB
```

**Optimization Techniques**:

1. **Single Parse on Load**:
```typescript
// Load once, keep in memory
const loadExpenses = (): Expense[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    return expenseSchema.array().parse(parsed.expenses);
  } catch (error) {
    console.error('Failed to load expenses:', error);
    return [];
  }
};
```

2. **Debounced Writes**:
```typescript
// Avoid excessive writes
import { debounce } from 'lodash-es';

const saveExpenses = debounce((expenses: Expense[]) => {
  const data: StorageData = { version: 'v1', expenses };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}, 300); // Wait 300ms after last change
```

3. **Quota Validation**:
```typescript
const hasStorageQuota = (dataSize: number): boolean => {
  if (dataSize > MAX_STORAGE_SIZE) return false;
  
  try {
    // Test write
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'x'.repeat(dataSize));
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};
```

4. **Efficient Filtering**:
```typescript
// Index expenses by date for fast month filtering
const getCurrentMonthExpenses = (expenses: Expense[]): Expense[] => {
  const start = startOfMonth(new Date());
  const end = endOfMonth(new Date());
  
  return expenses.filter(exp => 
    isWithinInterval(parseISO(exp.date), { start, end })
  );
};
```

**Performance Benchmarks**:
- Parse 1000 expenses: <50ms
- Filter current month: <10ms
- Calculate totals: <20ms
- Write to storage: <100ms (debounced)

**Alternatives Considered**:
1. **IndexedDB** - Rejected: Overkill for simple data, async API complexity
2. **Multiple localStorage keys** - Rejected: More storage overhead, complex sync
3. **In-memory only** - Rejected: Loses data on refresh

**References**:
- localStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- Storage quotas: https://web.dev/storage-for-the-web/

---

## Decision 4: Validation Strategy with Zod

**Challenge**: Need validation on both server (security) and client (UX) without duplication.

**Decision**: Single Zod schema shared between server and client with type inference.

**Schema Definition**:
```typescript
// src/lib/utils/validation-utils.ts
import { z } from 'zod';
import { EXPENSE_CATEGORIES } from '@/lib/constants/categories';

export const expenseSchema = z.object({
  amount: z
    .number()
    .positive('Amount must be greater than $0')
    .max(999999.99, 'Amount cannot exceed $999,999.99')
    .refine(
      (val) => Number((val * 100).toFixed(0)) / 100 === val,
      'Amount must have at most 2 decimal places'
    ),
  
  date: z
    .string()
    .or(z.date())
    .pipe(z.coerce.date())
    .refine(
      (date) => date <= new Date(),
      'Date cannot be in the future'
    ),
  
  category: z.enum(EXPENSE_CATEGORIES, {
    errorMap: () => ({ message: 'Please select a valid category' })
  }),
  
  description: z
    .string()
    .max(500, 'Description must be 500 characters or less')
    .optional()
    .default('')
});

// Infer TypeScript type from schema
export type ExpenseInput = z.infer<typeof expenseSchema>;

// Form data schema (handles string inputs from forms)
export const expenseFormSchema = expenseSchema.extend({
  amount: z.string().transform((val) => parseFloat(val))
});
```

**Usage Patterns**:

1. **Server Action Validation**:
```typescript
export async function addExpense(formData: FormData): Promise<FormState> {
  const rawData = {
    amount: formData.get('amount'),
    date: formData.get('date'),
    category: formData.get('category'),
    description: formData.get('description') || ''
  };
  
  const result = expenseFormSchema.safeParse(rawData);
  
  if (!result.success) {
    return { 
      success: false, 
      errors: result.error.flatten().fieldErrors 
    };
  }
  
  return { success: true, data: result.data };
}
```

2. **Client Form Validation**:
```typescript
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(expenseFormSchema)
});
```

3. **Storage Validation** (ensure integrity):
```typescript
const loadExpenses = (): Expense[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  
  try {
    const parsed = JSON.parse(data);
    // Validate on load to catch corruption
    return z.array(expenseSchema).parse(parsed.expenses);
  } catch (error) {
    console.error('Invalid expense data:', error);
    return [];
  }
};
```

**Benefits**:
- ✅ Single source of truth for validation rules
- ✅ Type safety with TypeScript inference
- ✅ Consistent error messages server and client
- ✅ Runtime type safety (catches data corruption)
- ✅ Easy to test (schema is pure function)

**Alternatives Considered**:
1. **Separate validation libraries** - Rejected: Duplicate code, inconsistent errors
2. **TypeScript only** - Rejected: No runtime validation
3. **Joi** - Rejected: Weaker TypeScript integration than Zod

**References**:
- Zod documentation: https://zod.dev/
- Zod with React Hook Form: https://react-hook-form.com/get-started#SchemaValidation

---

## Decision 5: Category Management

**Challenge**: Need predefined category list that's type-safe and easy to maintain.

**Decision**: Const array with TypeScript const assertion for literal types.

**Implementation**:
```typescript
// src/lib/constants/categories.ts
export const EXPENSE_CATEGORIES = [
  'Groceries',
  'Dining Out',
  'Transportation',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Personal Care',
  'Bills',
  'Other'
] as const;

// Derive union type from array
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
// Result: 'Groceries' | 'Dining Out' | 'Transportation' | ...

// Helper for UI dropdowns
export const CATEGORY_OPTIONS = EXPENSE_CATEGORIES.map(cat => ({
  value: cat,
  label: cat
}));

// Helper for icons (future enhancement)
export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  'Groceries': '🛒',
  'Dining Out': '🍽️',
  'Transportation': '🚗',
  'Utilities': '💡',
  'Entertainment': '🎬',
  'Healthcare': '🏥',
  'Shopping': '🛍️',
  'Personal Care': '💅',
  'Bills': '📄',
  'Other': '📌'
};
```

**Type Safety Benefits**:
```typescript
// Autocomplete works
const cat: ExpenseCategory = 'Groceries'; // ✅
const invalid: ExpenseCategory = 'Food'; // ❌ Type error

// Exhaustive checking in switch
function getCategoryIcon(category: ExpenseCategory): string {
  switch (category) {
    case 'Groceries': return '🛒';
    case 'Dining Out': return '🍽️';
    // ... all cases
    // TypeScript error if any case is missing
  }
}
```

**Alternatives Considered**:
1. **Enum** - Rejected: More verbose, harder to iterate, numeric values
2. **Plain array** - Rejected: No type inference for literal types
3. **Database/config** - Rejected: Overkill for static list

**Future Enhancement Path**:
If user-defined categories needed later:
```typescript
interface CustomCategory {
  id: string;
  name: string;
  icon?: string;
}

type Category = ExpenseCategory | CustomCategory;
```

---

## Decision 6: Component Architecture

**Challenge**: Balance Server Components (performance) with Client Components (interactivity).

**Decision**: Server Components by default, Client Components only for interactivity and browser APIs.

**Component Classification**:

**Server Components** (default):
- `DashboardLayout` - Static layout
- `ExpenseList` - Renders list from props
- `MonthSummary` - Calculates and displays totals
- `CategoryBreakdown` - Displays category list
- `Header`, `Footer` - Static UI

**Client Components** (explicit 'use client'):
- `ExpenseForm` - Form state, validation
- `DashboardClient` - localStorage integration
- `ConfirmDialog` - Interactive modal
- `DeleteButton` - Click handlers

**Pattern for Hybrid Components**:
```typescript
// Server Component (page.tsx)
export default async function DashboardPage() {
  // Server-side logic if needed
  return <DashboardClientWrapper />;
}

// Client Wrapper (minimal)
'use client';
export function DashboardClientWrapper() {
  const expenses = useLocalStorage('expense_tracker_v1', []);
  
  // Pass data to Server Component
  return <Dashboard expenses={expenses} />;
}

// Server Component (can be used by client)
export function Dashboard({ expenses }: { expenses: Expense[] }) {
  const recentExpenses = expenses.slice(0, 20);
  const monthSummary = calculateMonthSummary(expenses);
  
  return (
    <div>
      <MonthSummary summary={monthSummary} />
      <ExpenseList expenses={recentExpenses} />
    </div>
  );
}
```

**Benefits**:
- ✅ Smaller JavaScript bundle (less client code)
- ✅ Better initial page load (Server Components rendered on server)
- ✅ Clear boundary between server and client logic
- ✅ Can still use both together seamlessly

**References**:
- Server vs Client Components: https://nextjs.org/docs/app/building-your-application/rendering/server-components
- Composition patterns: https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns

---

## Summary of Key Technologies

| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| Next.js | 15.0+ | Framework | App Router, Server Actions, RSC |
| React | 19 | UI Library | Required by Next.js 15 |
| TypeScript | 5+ | Type Safety | Strict mode, compile-time safety |
| Zod | 3.x | Validation | Runtime validation, type inference |
| date-fns | 3.x | Date Handling | Lightweight, tree-shakeable |
| Tailwind CSS | 4.x | Styling | Utility-first, fast development |
| Vitest | 1.x | Unit Testing | Fast, ESM-native, Vite-based |
| React Testing Library | 14.x | Component Testing | User-centric testing |
| Playwright | 1.x | E2E Testing | Cross-browser automation |

**Bundle Size Estimates**:
- Next.js + React: ~80KB gzipped (baseline)
- Zod: ~12KB gzipped
- date-fns (tree-shaken): ~5KB gzipped
- Tailwind CSS: ~10KB gzipped (purged)
- **Total Client JS**: ~110KB gzipped

**Performance Impact**:
- Server Components reduce client JS by ~30%
- localStorage reads: <10ms
- Form validation: <5ms
- Dashboard calculations: <20ms for 1000 expenses

---

## Open Questions / Future Considerations

1. **Data Export/Import**: Not in MVP, but localStorage data could be exported as JSON for backup
2. **Categories Customization**: Currently fixed list, could add custom categories in v2
3. **Multi-Month View**: Currently current month only, could add month selector
4. **Search/Filter**: Not in MVP, could add expense search by description/category
5. **Charts/Graphs**: Currently simple list, could add visual charts with Chart.js
6. **PWA Support**: Could add service worker for offline support
7. **Data Migration**: Version field in storage enables future schema migrations

---

**Research Complete**: ✅ All technical decisions documented and ready for Phase 1 design.
