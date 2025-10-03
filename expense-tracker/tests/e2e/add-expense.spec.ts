import { test, expect } from '@playwright/test';

test.describe('Add Expense Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('should display add expense page with form', async ({ page }) => {
    await page.goto('/add');
    
    // Check page title
    await expect(page.locator('h1')).toContainText('Add Expense');
    
    // Check form fields exist
    await expect(page.locator('input[name="description"]')).toBeVisible();
    await expect(page.locator('input[name="amount"]')).toBeVisible();
    await expect(page.locator('input[name="date"]')).toBeVisible();
    await expect(page.locator('select[name="category"]')).toBeVisible();
    
    // Check submit button exists
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should successfully add a new expense with valid data', async ({ page }) => {
    await page.goto('/add');
    
    // Fill form with valid data
    await page.fill('input[name="description"]', 'Coffee at Starbucks');
    await page.fill('input[name="amount"]', '5.50');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for navigation to dashboard
    await page.waitForURL('/');
    
    // Verify success message or expense appears
    await expect(page.locator('text=Coffee at Starbucks')).toBeVisible();
    await expect(page.locator('text=$5.50')).toBeVisible();
  });

  test('should show validation error for negative amount', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="description"]', 'Test expense');
    await page.fill('input[name="amount"]', '-10');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Transportation');
    
    await page.click('button[type="submit"]');
    
    // Should show error and stay on page
    await expect(page.locator('text=/amount.*positive|must be greater than 0/i')).toBeVisible();
    await expect(page).toHaveURL('/add');
  });

  test('should show validation error for zero amount', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="description"]', 'Test expense');
    await page.fill('input[name="amount"]', '0');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Entertainment');
    
    await page.click('button[type="submit"]');
    
    // Should show error
    await expect(page.locator('text=/amount.*positive|must be greater than 0/i')).toBeVisible();
  });

  test('should show validation error for amount exceeding maximum', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="description"]', 'Expensive item');
    await page.fill('input[name="amount"]', '1000001'); // Max is 1,000,000
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Shopping');
    
    await page.click('button[type="submit"]');
    
    // Should show error
    await expect(page.locator('text=/amount.*exceed|maximum|1,000,000/i')).toBeVisible();
  });

  test('should show validation error for future date', async ({ page }) => {
    await page.goto('/add');
    
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    const futureDateStr = futureDate.toISOString().split('T')[0];
    
    await page.fill('input[name="description"]', 'Future expense');
    await page.fill('input[name="amount"]', '50');
    await page.fill('input[name="date"]', futureDateStr);
    await page.selectOption('select[name="category"]', 'Healthcare');
    
    await page.click('button[type="submit"]');
    
    // Should show error
    await expect(page.locator('text=/date.*future|cannot be in the future/i')).toBeVisible();
  });

  test('should show validation error for empty description', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="amount"]', '25');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Utilities');
    
    await page.click('button[type="submit"]');
    
    // Should show error
    await expect(page.locator('text=/description.*required/i')).toBeVisible();
  });

  test('should add multiple expenses successfully', async ({ page }) => {
    // Add first expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Grocery shopping');
    await page.fill('input[name="amount"]', '75.25');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Add second expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Gas station');
    await page.fill('input[name="amount"]', '45.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Transportation');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Verify both expenses appear on dashboard
    await expect(page.locator('text=Grocery shopping')).toBeVisible();
    await expect(page.locator('text=Gas station')).toBeVisible();
  });

  test('should persist expense after page reload', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="description"]', 'Netflix subscription');
    await page.fill('input[name="amount"]', '15.99');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Entertainment');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Reload page
    await page.reload();
    
    // Expense should still be visible
    await expect(page.locator('text=Netflix subscription')).toBeVisible();
    await expect(page.locator('text=$15.99')).toBeVisible();
  });

  test('should navigate back to dashboard using header link', async ({ page }) => {
    await page.goto('/add');
    
    // Click dashboard link in header
    await page.click('text=Dashboard');
    
    await expect(page).toHaveURL('/');
  });

  test('should format currency correctly in form preview', async ({ page }) => {
    await page.goto('/add');
    
    await page.fill('input[name="description"]', 'Test expense');
    await page.fill('input[name="amount"]', '1234.56');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Should display formatted currency
    await expect(page.locator('text=$1,234.56')).toBeVisible();
  });
});
