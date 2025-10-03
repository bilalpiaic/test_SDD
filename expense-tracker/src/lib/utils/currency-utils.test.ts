import { describe, it, expect } from 'vitest';
import { formatCurrency, roundToCents, parseCurrencyInput } from './currency-utils';

describe('formatCurrency', () => {
  it('should format amount with 2 decimals', () => {
    expect(formatCurrency(45.99)).toBe('$45.99');
  });
  
  it('should format whole number with .00', () => {
    expect(formatCurrency(100)).toBe('$100.00');
  });
  
  it('should format large amounts with commas', () => {
    expect(formatCurrency(1234.56)).toBe('$1,234.56');
  });
  
  it('should format very large amounts', () => {
    expect(formatCurrency(999999.99)).toBe('$999,999.99');
  });
});

describe('roundToCents', () => {
  it('should round to 2 decimal places', () => {
    expect(roundToCents(45.999)).toBe(46.00);
    expect(roundToCents(45.001)).toBe(45.00);
  });
  
  it('should handle already rounded values', () => {
    expect(roundToCents(45.99)).toBe(45.99);
  });
});

describe('parseCurrencyInput', () => {
  it('should parse valid currency string', () => {
    expect(parseCurrencyInput('45.99')).toBe(45.99);
  });
  
  it('should remove dollar sign', () => {
    expect(parseCurrencyInput('$45.99')).toBe(45.99);
  });
  
  it('should return 0 for invalid input', () => {
    expect(parseCurrencyInput('invalid')).toBe(0);
  });
});
