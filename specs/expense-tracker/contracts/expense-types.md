# Contract: TypeScript Types and Interfaces

**Feature**: expense-tracker  
**File**: `src/lib/types/expense.ts`  
**Type**: TypeScript Type Definitions

## Core Types

### Expense
```typescript
export interface Expense {
  id: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  description: string;
  createdAt: string;
}
```

### ExpenseCategory
```typescript
export type ExpenseCategory = 
  | 'Groceries'
  | 'Dining Out'
  | 'Transportation'
  | 'Utilities'
  | 'Entertainment'
  | 'Healthcare'
  | 'Shopping'
  | 'Personal Care'
  | 'Bills'
  | 'Other';
```

## Form Types

### ExpenseFormData
```typescript
export interface ExpenseFormData {
  amount: string;
  date: string;
  category: ExpenseCategory;
  description: string;
}
```

### FormState
```typescript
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
```

## Action Result Types

### ActionResult
```typescript
export type ActionResult =
  | { success: true; message: string }
  | { success: false; error: string };
```

## Display Types

### MonthSummary
```typescript
export interface MonthSummary {
  totalAmount: number;
  totalCount: number;
  categoryBreakdown: CategoryBreakdown[];
  monthLabel: string;
}
```

### CategoryBreakdown
```typescript
export interface CategoryBreakdown {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
  count: number;
}
```

### DashboardData
```typescript
export interface DashboardData {
  recentExpenses: Expense[];
  monthSummary: MonthSummary;
  hasMore: boolean;
}
```

## Storage Types

### StorageData
```typescript
export interface StorageData {
  version: string;
  expenses: Expense[];
  lastModified?: string;
}
```

---

**Contract Status**: ✅ Defined
