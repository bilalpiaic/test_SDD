import { describe, it, expect } from 'vitest';
import { expenseSchema, expenseFormSchema } from './validation-utils';

describe('expenseSchema', () => {
  it('should validate valid expense data', () => {
    const validData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 45.99,
      date: '2025-01-03',
      category: 'Groceries',
      description: 'Weekly shopping',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.amount).toBe(45.99);
      expect(result.data.category).toBe('Groceries');
    }
  });
  
  it('should reject negative amount', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: -10,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject zero amount', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 0,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject amount over maximum', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 1000000,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject amount with more than 2 decimal places', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 45.999,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject invalid category', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 10,
      date: '2025-01-03',
      category: 'InvalidCategory',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should allow optional description', () => {
    const validData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 10,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
  
  it('should reject description over 500 characters', () => {
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 10,
      date: '2025-01-03',
      category: 'Groceries',
      description: 'x'.repeat(501),
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject invalid UUID format', () => {
    const invalidData = {
      id: 'not-a-uuid',
      amount: 10,
      date: '2025-01-03',
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
  
  it('should reject future date', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const futureDateStr = futureDate.toISOString().split('T')[0];
    
    const invalidData = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      amount: 10,
      date: futureDateStr,
      category: 'Groceries',
      description: '',
      createdAt: '2025-01-03T14:30:00.000Z'
    };
    
    const result = expenseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('expenseFormSchema', () => {
  it('should parse string amount to number', () => {
    const formData = {
      amount: '45.99',
      date: '2025-01-03',
      category: 'Groceries',
      description: 'Test'
    };
    
    const result = expenseFormSchema.safeParse(formData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(typeof result.data.amount).toBe('number');
      expect(result.data.amount).toBe(45.99);
    }
  });
  
  it('should reject invalid number string', () => {
    const formData = {
      amount: 'not-a-number',
      date: '2025-01-03',
      category: 'Groceries',
      description: 'Test'
    };
    
    const result = expenseFormSchema.safeParse(formData);
    expect(result.success).toBe(false);
  });
  
  it('should handle empty description', () => {
    const formData = {
      amount: '10.00',
      date: '2025-01-03',
      category: 'Groceries',
      description: ''
    };
    
    const result = expenseFormSchema.safeParse(formData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.description).toBe('');
    }
  });
});
