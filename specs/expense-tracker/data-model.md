# Data Model: Expense Tracker

**Feature**: expense-tracker  
**Date**: 2025-01-03  
**Phase**: 1 - Design

## Overview

This document defines all data entities, their relationships, validation rules, and state transitions for the expense tracker application.

---

## Core Entities

### 1. Expense

Represents a single spending transaction.

#### TypeScript Interface

```typescript
interface Expense {
  id: string;              // UUID v4, unique identifier
  amount: number;          // Monetary value (positive, 2 decimals)
  date: string;            // ISO 8601 date string (YYYY-MM-DD)
  category: ExpenseCategory; // One of predefined categories
  description: string;     // Optional context (max 500 chars)
  createdAt: string;       // ISO 8601 timestamp of creation
}
```

#### Field Specifications

| Field | Type | Required | Constraints | Default | Notes |
|-------|------|----------|-------------|---------|-------|
| `id` | string | Yes | UUID v4 format | Generated | Unique identifier |
| `amount` | number | Yes | > 0, ≤ 999999.99, 2 decimals | - | Stored as number, not cents |
| `date` | string | Yes | Valid date, not future | - | ISO 8601 format |
| `category` | ExpenseCategory | Yes | Must be in EXPENSE_CATEGORIES | - | String literal union |
| `description` | string | No | Max 500 chars | "" | Empty string if not provided |
| `createdAt` | string | Yes | ISO 8601 timestamp | Generated | Audit trail |

#### Validation Rules (Zod Schema)

```typescript
const expenseSchema = z.object({
  id: z.string().uuid(),
  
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
    .refine(
      (dateStr) => {
        const date = new Date(dateStr);
        return !isNaN(date.getTime()) && date <= new Date();
      },
      'Date must be valid and not in the future'
    ),
  
  category: z.enum(EXPENSE_CATEGORIES),
  
  description: z
    .string()
    .max(500, 'Description must be 500 characters or less')
    .default(''),
  
  createdAt: z.string().datetime()
});
```

#### Business Rules

1. **Immutability**: Once created, expenses cannot be edited (only deleted)
2. **Date Constraint**: Expenses can only be recorded for today or past dates
3. **Amount Precision**: Always stored with exactly 2 decimal places
4. **Category Validation**: Must match one of the predefined categories
5. **ID Generation**: Server-side using `crypto.randomUUID()`
6. **Timestamp**: `createdAt` generated on creation, never modified

#### Example Instances

```typescript
// Valid expense
const validExpense: Expense = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  amount: 45.99,
  date: "2025-01-03",
  category: "Groceries",
  description: "Weekly shopping at Whole Foods",
  createdAt: "2025-01-03T14:30:00.000Z"
};

// Minimal expense (no description)
const minimalExpense: Expense = {
  id: "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
  amount: 12.50,
  date: "2025-01-02",
  category: "Transportation",
  description: "",
  createdAt: "2025-01-02T08:15:00.000Z"
};
```

---

### 2. Category (Type)

Categories are predefined and immutable (not stored as separate entities).

#### TypeScript Definition

```typescript
// Const array for categories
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

// Derive union type
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
// Result: 'Groceries' | 'Dining Out' | 'Transportation' | 'Utilities' | 
//         'Entertainment' | 'Healthcare' | 'Shopping' | 'Personal Care' | 
//         'Bills' | 'Other'
```

#### Category Properties

| Category | Description | Typical Examples |
|----------|-------------|------------------|
| Groceries | Food and household items | Supermarket, grocery store |
| Dining Out | Restaurants and takeout | Restaurants, cafes, food delivery |
| Transportation | Travel and commute | Gas, parking, public transit, ride-share |
| Utilities | Home services | Electricity, water, internet, phone |
| Entertainment | Leisure activities | Movies, concerts, streaming services |
| Healthcare | Medical expenses | Doctor visits, medications, insurance |
| Shopping | Non-grocery purchases | Clothing, electronics, home goods |
| Personal Care | Beauty and wellness | Haircuts, gym, cosmetics |
| Bills | Regular payments | Rent, subscriptions, insurance |
| Other | Miscellaneous | Anything not fitting above categories |

---

## Derived Data Structures

### 3. MonthSummary

Aggregated data for dashboard display (current month only).

```typescript
interface MonthSummary {
  totalAmount: number;          // Sum of all expenses in current month
  totalCount: number;           // Count of expenses in current month
  categoryBreakdown: CategoryBreakdown[];  // Breakdown by category
  monthLabel: string;           // e.g., "January 2025"
}
```

**Calculation Logic**:
```typescript
function calculateMonthSummary(expenses: Expense[]): MonthSummary {
  const currentMonth = getCurrentMonthExpenses(expenses);
  
  const totalAmount = currentMonth.reduce((sum, exp) => sum + exp.amount, 0);
  const totalCount = currentMonth.length;
  
  const categoryBreakdown = calculateCategoryBreakdown(currentMonth, totalAmount);
  
  return {
    totalAmount: roundToCents(totalAmount),
    totalCount,
    categoryBreakdown,
    monthLabel: format(new Date(), 'MMMM yyyy')
  };
}
```

---

### 4. CategoryBreakdown

Per-category spending summary.

```typescript
interface CategoryBreakdown {
  category: ExpenseCategory;    // Category name
  amount: number;               // Total spent in this category
  percentage: number;           // Percentage of total spending (0-100)
  count: number;                // Number of expenses in this category
}
```

**Calculation Logic**:
```typescript
function calculateCategoryBreakdown(
  expenses: Expense[], 
  totalAmount: number
): CategoryBreakdown[] {
  // Group by category
  const grouped = expenses.reduce((acc, exp) => {
    if (!acc[exp.category]) {
      acc[exp.category] = { amount: 0, count: 0 };
    }
    acc[exp.category].amount += exp.amount;
    acc[exp.category].count += 1;
    return acc;
  }, {} as Record<ExpenseCategory, { amount: number; count: number }>);
  
  // Calculate percentages
  return EXPENSE_CATEGORIES
    .map(category => ({
      category,
      amount: roundToCents(grouped[category]?.amount || 0),
      percentage: totalAmount > 0 
        ? Math.round((grouped[category]?.amount || 0) / totalAmount * 100) 
        : 0,
      count: grouped[category]?.count || 0
    }))
    .filter(item => item.count > 0)  // Only show categories with expenses
    .sort((a, b) => b.amount - a.amount);  // Sort by amount descending
}
```

**Example Output**:
```typescript
const breakdown: CategoryBreakdown[] = [
  { category: 'Groceries', amount: 450.00, percentage: 45, count: 8 },
  { category: 'Dining Out', amount: 200.50, percentage: 20, count: 5 },
  { category: 'Transportation', amount: 150.00, percentage: 15, count: 10 },
  { category: 'Entertainment', amount: 100.00, percentage: 10, count: 2 },
  { category: 'Utilities', amount: 99.99, percentage: 10, count: 3 }
  // Total: $1000.49, 100%, 28 expenses
];
```

---

### 5. StorageData

Structure for localStorage persistence.

```typescript
interface StorageData {
  version: string;      // Schema version for future migrations (e.g., 'v1')
  expenses: Expense[];  // Array of all expenses
  lastModified?: string; // ISO timestamp of last modification
}
```

**Storage Key**: `expense_tracker_v1`

**Serialization**:
```typescript
const saveToStorage = (expenses: Expense[]): void => {
  const data: StorageData = {
    version: 'v1',
    expenses,
    lastModified: new Date().toISOString()
  };
  
  localStorage.setItem('expense_tracker_v1', JSON.stringify(data));
};
```

**Deserialization with Validation**:
```typescript
const loadFromStorage = (): Expense[] => {
  try {
    const raw = localStorage.getItem('expense_tracker_v1');
    if (!raw) return [];
    
    const data = JSON.parse(raw) as StorageData;
    
    // Validate version
    if (data.version !== 'v1') {
      console.warn('Unknown storage version:', data.version);
      // Could trigger migration here
    }
    
    // Validate each expense
    return z.array(expenseSchema).parse(data.expenses);
  } catch (error) {
    console.error('Failed to load expenses:', error);
    return [];
  }
};
```

---

### 6. Form Data Types

Types for form handling and validation.

```typescript
// Raw form data (from FormData API)
interface ExpenseFormData {
  amount: string;           // Input as string (e.g., "45.99")
  date: string;             // Input as string (YYYY-MM-DD)
  category: ExpenseCategory;
  description: string;
}

// Validated form input (after Zod parsing)
interface ExpenseInput {
  amount: number;           // Parsed to number
  date: Date;               // Parsed to Date object
  category: ExpenseCategory;
  description: string;
}

// Server Action result
interface FormState {
  success: boolean;
  data?: Expense;           // Returned on success
  errors?: {                // Returned on validation error
    amount?: string[];
    date?: string[];
    category?: string[];
    description?: string[];
  };
  message?: string;         // User-facing message
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────┐
│                         Expense                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ id: UUID                                               │ │
│  │ amount: number (0.01 - 999999.99)                     │ │
│  │ date: string (ISO, past/present)                      │ │
│  │ category: ExpenseCategory ─────────────────┐          │ │
│  │ description: string (0-500 chars)          │          │ │
│  │ createdAt: string (ISO timestamp)          │          │ │
│  └──────────────────────────────────────────┬─┘          │ │
└───────────────────────────────────────────┬─┘────────────┘ │
                                            │                 │
                     ┌──────────────────────┘                 │
                     │                                        │
                     ▼                                        ▼
          ┌────────────────────┐                  ┌──────────────────┐
          │ ExpenseCategory    │                  │ MonthSummary     │
          │ (Type/Const)       │                  │ (Derived)        │
          ├────────────────────┤                  ├──────────────────┤
          │ 'Groceries'        │                  │ totalAmount      │
          │ 'Dining Out'       │                  │ totalCount       │
          │ 'Transportation'   │◄─────────────────│ categoryBreakdown│
          │ 'Utilities'        │                  │ monthLabel       │
          │ 'Entertainment'    │                  └──────────────────┘
          │ 'Healthcare'       │                           │
          │ 'Shopping'         │                           │
          │ 'Personal Care'    │                           ▼
          │ 'Bills'            │              ┌─────────────────────┐
          │ 'Other'            │              │ CategoryBreakdown[] │
          └────────────────────┘              ├─────────────────────┤
                                              │ category            │
                                              │ amount              │
                                              │ percentage          │
                                              │ count               │
                                              └─────────────────────┘
```

**Key Points**:
- No foreign keys (flat structure)
- Category is a type, not a stored entity
- MonthSummary and CategoryBreakdown are calculated, not stored
- All relationships are compositional (not relational)

---

## State Transitions

### Expense Lifecycle

```
[Non-Existent]
      │
      │ User submits form
      │ Server Action validates
      │ Client receives validated data
      ▼
[Created] ──────────────────────────────────────────┐
      │                                             │
      │ Stored in localStorage                      │
      │ Displayed in lists                          │
      │ Included in calculations                    │
      │                                             │
      │ User clicks delete                          │
      │ Confirmation dialog shown                   │
      │ User confirms                               │
      ▼                                             │
[Deleted] ◄─────────────────────────────────────────┘
      │
      │ Removed from localStorage
      │ Removed from UI
      │ Calculations updated
      ▼
[Non-Existent]
```

**State Rules**:
1. Expenses cannot transition from Created back to Non-Existent except via Delete
2. Expenses cannot be modified once Created (immutable)
3. Delete operation is immediate (no soft delete, no trash/undo)

---

## Data Integrity Constraints

### Storage Layer
- Expenses array must be valid JSON
- Each expense must pass Zod schema validation
- No duplicate IDs allowed
- Storage size must not exceed browser limit (~5MB)

### Application Layer
- Amount calculations must be precise (no floating-point errors)
- Dates must be in user's local timezone
- Current month filter must be accurate across month boundaries
- Category totals must sum to match overall total

### Validation Gates
1. **Input Validation** (form submission): Zod schema on client and server
2. **Storage Validation** (on load): Zod schema parse with error recovery
3. **Display Validation** (rendering): TypeScript type checking

---

## Performance Considerations

### In-Memory Optimization
```typescript
// Load once, filter/calculate from memory
const expenses = loadFromStorage();  // Parse once

// Fast operations on in-memory array
const currentMonth = filterCurrentMonth(expenses);  // O(n)
const totals = calculateTotals(currentMonth);       // O(n)
const recent = expenses.slice(0, 20);               // O(1)
```

### Storage Optimization
- Single parse/stringify per operation
- Debounced writes (300ms)
- No unnecessary serialization

### Calculation Optimization
- Memoize month boundaries (only recalculate on date change)
- Cache category breakdown (only recalculate on expense change)
- Use efficient array methods (reduce, filter, map)

---

## Data Migration Strategy

**Version Field**: Enables future schema changes

```typescript
// Future migration example (v1 → v2)
function migrateStorage(data: StorageData): StorageData {
  if (data.version === 'v1') {
    // Add new field to v2
    const migratedExpenses = data.expenses.map(exp => ({
      ...exp,
      tags: []  // New field in v2
    }));
    
    return {
      version: 'v2',
      expenses: migratedExpenses
    };
  }
  
  return data;
}
```

---

**Data Model Complete**: ✅ All entities, relationships, and constraints defined.
