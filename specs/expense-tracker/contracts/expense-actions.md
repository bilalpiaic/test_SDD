# Contract: Expense Server Actions

**Feature**: expense-tracker  
**File**: `src/lib/actions/expense-actions.ts`  
**Type**: Server Actions (Next.js 15)

## Overview

Defines the contract for Server Actions that handle expense mutations. These actions validate input, perform business logic, and return results for client-side storage updates.

---

## Action 1: addExpense

### Signature

```typescript
export async function addExpense(
  prevState: FormState,
  formData: FormData
): Promise<FormState>
```

### Purpose

Validates and creates a new expense from form submission. Returns validated expense data for client to store in localStorage.

### Input

**Type**: `FormData` (from HTML form submission)

| Field | Type | Source | Required | Example |
|-------|------|--------|----------|---------|
| amount | string | `<input name="amount">` | Yes | "45.99" |
| date | string | `<input type="date" name="date">` | Yes | "2025-01-03" |
| category | string | `<select name="category">` | Yes | "Groceries" |
| description | string | `<textarea name="description">` | No | "Weekly shopping" |

**prevState**: Previous form state (for progressive enhancement)

### Output

**Type**: `FormState`

#### Success Response
```typescript
{
  success: true,
  data: {
    id: "550e8400-e29b-41d4-a716-446655440000",
    amount: 45.99,
    date: "2025-01-03",
    category: "Groceries",
    description: "Weekly shopping",
    createdAt: "2025-01-03T14:30:00.000Z"
  },
  message: "Expense added successfully"
}
```

#### Error Response
```typescript
{
  success: false,
  errors: {
    amount: ["Amount must be greater than $0"],
    date: ["Date cannot be in the future"],
    category: ["Please select a valid category"],
    description: ["Description must be 500 characters or less"]
  },
  message: "Please correct the errors below"
}
```

### Validation Rules

1. **Amount**:
   - Must be a valid number
   - Must be > 0
   - Must be ≤ 999,999.99
   - Must have at most 2 decimal places
   - Error messages:
     - "Amount is required"
     - "Amount must be a valid number"
     - "Amount must be greater than $0"
     - "Amount cannot exceed $999,999.99"
     - "Amount must have at most 2 decimal places"

2. **Date**:
   - Must be a valid date string (YYYY-MM-DD)
   - Must be today or in the past
   - Error messages:
     - "Date is required"
     - "Date must be a valid date"
     - "Date cannot be in the future"

3. **Category**:
   - Must be one of EXPENSE_CATEGORIES
   - Error messages:
     - "Category is required"
     - "Please select a valid category"

4. **Description** (optional):
   - If provided, max 500 characters
   - Error messages:
     - "Description must be 500 characters or less"

### Business Logic

1. Parse and validate form data with Zod schema
2. Generate unique ID (UUID v4) using `crypto.randomUUID()`
3. Generate createdAt timestamp (ISO 8601)
4. Convert amount string to number with 2 decimal precision
5. Parse date string to ISO format
6. Return validated expense object

### Side Effects

**None** - This action does NOT:
- Store data in database
- Write to localStorage (client handles this)
- Perform any I/O operations

Returns data for client to handle storage.

### Error Handling

```typescript
try {
  // Validation logic
  const result = expenseFormSchema.safeParse(data);
  
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: "Please correct the errors below"
    };
  }
  
  // Success path
  const expense: Expense = {
    id: crypto.randomUUID(),
    ...result.data,
    createdAt: new Date().toISOString()
  };
  
  return {
    success: true,
    data: expense,
    message: "Expense added successfully"
  };
} catch (error) {
  return {
    success: false,
    message: "An unexpected error occurred. Please try again."
  };
}
```

### Usage Example

```typescript
// In a form component
'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { addExpense } from '@/lib/actions/expense-actions';

export function ExpenseForm() {
  const [state, formAction] = useFormState(addExpense, { success: false });
  
  useEffect(() => {
    if (state.success && state.data) {
      // Store in localStorage
      const expenses = loadExpenses();
      expenses.push(state.data);
      saveExpenses(expenses);
      
      // Reset form, show success message, redirect
      router.push('/');
    }
  }, [state]);
  
  return (
    <form action={formAction}>
      <input type="number" name="amount" step="0.01" required />
      {state.errors?.amount && <span>{state.errors.amount[0]}</span>}
      
      <input type="date" name="date" required />
      {state.errors?.date && <span>{state.errors.date[0]}</span>}
      
      <select name="category" required>
        {EXPENSE_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>
      {state.errors?.category && <span>{state.errors.category[0]}</span>}
      
      <textarea name="description" />
      {state.errors?.description && <span>{state.errors.description[0]}</span>}
      
      <button type="submit">Add Expense</button>
    </form>
  );
}
```

### Test Contract

```typescript
describe('addExpense Server Action', () => {
  describe('Success Cases', () => {
    it('should return success with valid complete data', async () => {
      const formData = new FormData();
      formData.set('amount', '45.99');
      formData.set('date', '2025-01-03');
      formData.set('category', 'Groceries');
      formData.set('description', 'Weekly shopping');
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data?.amount).toBe(45.99);
      expect(result.data?.category).toBe('Groceries');
      expect(result.data?.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    });
    
    it('should return success with minimal data (no description)', async () => {
      const formData = new FormData();
      formData.set('amount', '10.00');
      formData.set('date', '2025-01-02');
      formData.set('category', 'Transportation');
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(true);
      expect(result.data?.description).toBe('');
    });
  });
  
  describe('Validation Errors', () => {
    it('should return error for negative amount', async () => {
      const formData = new FormData();
      formData.set('amount', '-10');
      formData.set('date', '2025-01-03');
      formData.set('category', 'Groceries');
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(false);
      expect(result.errors?.amount).toBeDefined();
    });
    
    it('should return error for future date', async () => {
      const formData = new FormData();
      formData.set('amount', '10.00');
      formData.set('date', '2099-12-31');
      formData.set('category', 'Groceries');
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(false);
      expect(result.errors?.date).toBeDefined();
    });
    
    it('should return error for invalid category', async () => {
      const formData = new FormData();
      formData.set('amount', '10.00');
      formData.set('date', '2025-01-03');
      formData.set('category', 'InvalidCategory');
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(false);
      expect(result.errors?.category).toBeDefined();
    });
    
    it('should return error for description over 500 characters', async () => {
      const formData = new FormData();
      formData.set('amount', '10.00');
      formData.set('date', '2025-01-03');
      formData.set('category', 'Groceries');
      formData.set('description', 'x'.repeat(501));
      
      const result = await addExpense({ success: false }, formData);
      
      expect(result.success).toBe(false);
      expect(result.errors?.description).toBeDefined();
    });
  });
});
```

---

## Action 2: deleteExpense

### Signature

```typescript
export async function deleteExpense(
  expenseId: string
): Promise<ActionResult>
```

### Purpose

Validates expense ID for deletion. Returns success/failure for client to proceed with localStorage removal.

### Input

**Type**: `string`

| Parameter | Type | Required | Format | Example |
|-----------|------|----------|--------|---------|
| expenseId | string | Yes | UUID v4 | "550e8400-e29b-41d4-a716-446655440000" |

### Output

**Type**: `ActionResult`

#### Success Response
```typescript
{
  success: true,
  message: "Expense deleted successfully"
}
```

#### Error Response
```typescript
{
  success: false,
  error: "Invalid expense ID format"
}
```

or

```typescript
{
  success: false,
  error: "Expense not found"
}
```

### Validation Rules

1. **ID Format**:
   - Must be a valid UUID v4 format
   - Error message: "Invalid expense ID format"

2. **Existence** (checked by client):
   - Client verifies expense exists before calling action
   - If not found: Error message: "Expense not found"

### Business Logic

1. Validate ID format (UUID v4 regex)
2. Return success for client to proceed with deletion

**Note**: This action validates the ID but does NOT check if expense exists in localStorage (client's responsibility). The action returns success if ID is valid format, client handles the actual deletion and existence check.

### Side Effects

**None** - This action does NOT:
- Delete from localStorage (client handles this)
- Perform any I/O operations

Returns validation result for client to handle storage.

### Error Handling

```typescript
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function deleteExpense(expenseId: string): Promise<ActionResult> {
  try {
    if (!UUID_REGEX.test(expenseId)) {
      return {
        success: false,
        error: "Invalid expense ID format"
      };
    }
    
    return {
      success: true,
      message: "Expense deleted successfully"
    };
  } catch (error) {
    return {
      success: false,
      error: "An unexpected error occurred. Please try again."
    };
  }
}
```

### Usage Example

```typescript
// In a component with delete button
'use client';
import { deleteExpense } from '@/lib/actions/expense-actions';
import { useState } from 'react';

export function DeleteButton({ expenseId }: { expenseId: string }) {
  const [showConfirm, setShowConfirm] = useState(false);
  
  const handleDelete = async () => {
    // Call Server Action
    const result = await deleteExpense(expenseId);
    
    if (result.success) {
      // Remove from localStorage
      const expenses = loadExpenses();
      const updated = expenses.filter(exp => exp.id !== expenseId);
      saveExpenses(updated);
      
      // Update UI
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.error);
    }
    
    setShowConfirm(false);
  };
  
  return (
    <>
      <button onClick={() => setShowConfirm(true)}>Delete</button>
      {showConfirm && (
        <ConfirmDialog
          message="Are you sure you want to delete this expense?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
```

### Test Contract

```typescript
describe('deleteExpense Server Action', () => {
  describe('Success Cases', () => {
    it('should return success for valid UUID', async () => {
      const validId = "550e8400-e29b-41d4-a716-446655440000";
      
      const result = await deleteExpense(validId);
      
      expect(result.success).toBe(true);
      expect(result.message).toBe("Expense deleted successfully");
    });
  });
  
  describe('Validation Errors', () => {
    it('should return error for invalid UUID format', async () => {
      const invalidId = "not-a-uuid";
      
      const result = await deleteExpense(invalidId);
      
      expect(result.success).toBe(false);
      expect(result.error).toBe("Invalid expense ID format");
    });
    
    it('should return error for empty string', async () => {
      const result = await deleteExpense("");
      
      expect(result.success).toBe(false);
      expect(result.error).toBe("Invalid expense ID format");
    });
    
    it('should return error for UUID v1 (not v4)', async () => {
      const uuidV1 = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
      
      const result = await deleteExpense(uuidV1);
      
      expect(result.success).toBe(false);
      expect(result.error).toBe("Invalid expense ID format");
    });
  });
});
```

---

## Type Definitions

```typescript
// FormState for addExpense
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

// ActionResult for deleteExpense
export type ActionResult =
  | { success: true; message: string }
  | { success: false; error: string };
```

---

## Implementation Checklist

- [ ] Import Zod schemas from validation-utils.ts
- [ ] Import EXPENSE_CATEGORIES from constants/categories.ts
- [ ] Implement addExpense with proper validation
- [ ] Implement deleteExpense with UUID validation
- [ ] Add 'use server' directive at top of file
- [ ] Export both functions
- [ ] Write contract tests (above)
- [ ] Verify TypeScript strict mode compliance
- [ ] Test with actual form submissions

---

**Contract Status**: ✅ Defined and ready for implementation
