/**
 * Format a number as USD currency
 * Always shows 2 decimal places and includes dollar sign
 * 
 * @example
 * formatCurrency(45.99) // "$45.99"
 * formatCurrency(1234.56) // "$1,234.56"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Round a number to 2 decimal places (cents)
 * Ensures consistent precision for currency calculations
 * 
 * @example
 * roundToCents(45.999) // 46.00
 * roundToCents(45.001) // 45.00
 */
export function roundToCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Parse currency input string to number
 * Removes dollar signs, commas, and other formatting
 * Returns 0 for invalid input
 * 
 * @example
 * parseCurrencyInput("$1,234.56") // 1234.56
 * parseCurrencyInput("45.99") // 45.99
 * parseCurrencyInput("invalid") // 0
 */
export function parseCurrencyInput(input: string): number {
  // Remove everything except digits and decimal point
  const cleaned = input.replace(/[^0-9.]/g, '');
  const num = parseFloat(cleaned);
  
  if (isNaN(num)) {
    return 0;
  }
  
  return roundToCents(num);
}
