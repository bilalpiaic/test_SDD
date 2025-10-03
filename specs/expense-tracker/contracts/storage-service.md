# Contract: Storage Service

**Feature**: expense-tracker  
**File**: `src/lib/utils/storage-utils.ts`  
**Type**: Client-Side Service (localStorage wrapper)

## Interface

```typescript
export class StorageService {
  private readonly STORAGE_KEY = 'expense_tracker_v1';
  
  // Load all expenses from localStorage
  loadExpenses(): Expense[];
  
  // Save single expense (add to array)
  saveExpense(expense: Expense): void;
  
  // Remove expense by ID
  removeExpense(id: string): boolean;
  
  // Get expenses for current month
  getCurrentMonthExpenses(): Expense[];
  
  // Clear all data
  clearAll(): void;
  
  // Check if storage has quota for data
  hasStorageQuota(dataSize: number): boolean;
}
```

## Methods

### loadExpenses()
```typescript
loadExpenses(): Expense[]
```
- Reads from localStorage
- Parses JSON
- Validates with Zod
- Returns empty array on error
- No side effects

### saveExpense(expense: Expense)
```typescript
saveExpense(expense: Expense): void
```
- Loads current expenses
- Appends new expense
- Validates total data size
- Writes to localStorage
- Throws on quota exceeded

### removeExpense(id: string)
```typescript
removeExpense(id: string): boolean
```
- Loads current expenses
- Filters out expense with matching ID
- Writes updated array
- Returns true if found and removed, false otherwise

### getCurrentMonthExpenses()
```typescript
getCurrentMonthExpenses(): Expense[]
```
- Loads all expenses
- Filters by current month (start to end)
- Returns filtered array
- Uses date-fns for month boundaries

### clearAll()
```typescript
clearAll(): void
```
- Removes storage key
- For testing/reset purposes

### hasStorageQuota(dataSize: number)
```typescript
hasStorageQuota(dataSize: number): boolean
```
- Tests if data size fits in localStorage
- Returns true if quota available
- Returns false if would exceed limit

## Error Handling

```typescript
try {
  const data = localStorage.getItem(this.STORAGE_KEY);
  return JSON.parse(data || '[]');
} catch (error) {
  console.error('Storage error:', error);
  return [];
}
```

## Test Contract

```typescript
describe('StorageService', () => {
  let service: StorageService;
  
  beforeEach(() => {
    service = new StorageService();
    localStorage.clear();
  });
  
  it('should save and load expenses', () => {
    const expense = createMockExpense();
    service.saveExpense(expense);
    
    const loaded = service.loadExpenses();
    expect(loaded).toContainEqual(expense);
  });
  
  it('should remove expense by ID', () => {
    const expense = createMockExpense();
    service.saveExpense(expense);
    
    const removed = service.removeExpense(expense.id);
    expect(removed).toBe(true);
    expect(service.loadExpenses()).toHaveLength(0);
  });
  
  it('should filter current month expenses', () => {
    const thisMonth = createMockExpense({ date: new Date().toISOString() });
    const lastMonth = createMockExpense({ date: '2024-12-15' });
    
    service.saveExpense(thisMonth);
    service.saveExpense(lastMonth);
    
    const current = service.getCurrentMonthExpenses();
    expect(current).toHaveLength(1);
    expect(current[0].id).toBe(thisMonth.id);
  });
});
```

---

**Contract Status**: ✅ Defined
