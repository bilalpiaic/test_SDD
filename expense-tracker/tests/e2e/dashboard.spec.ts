import { test, expect } from '@playwright/test';

test.describe('Dashboard Display', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('should display empty state when no expenses exist', async ({ page }) => {
    await page.goto('/');
    
    // Should show empty state message
    await expect(page.locator('text=/no expenses|empty|start tracking|get started/i')).toBeVisible();
    
    // Should show link or button to add expense
    await expect(page.locator('a[href="/add"], button:has-text("Add")')).toBeVisible();
  });

  test('should display page title and navigation', async ({ page }) => {
    await page.goto('/');
    
    // Check for main heading
    await expect(page.locator('h1, h2')).toContainText(/dashboard|expense tracker/i);
    
    // Check navigation links
    await expect(page.locator('a[href="/"], text=Dashboard')).toBeVisible();
    await expect(page.locator('a[href="/add"], text=/add.*expense/i')).toBeVisible();
    await expect(page.locator('a[href="/expenses"], text=/all.*expenses|view.*expenses/i')).toBeVisible();
  });

  test('should display recent expenses after adding them', async ({ page }) => {
    // Add test expenses
    const expenses = [
      { description: 'Coffee', amount: '5.50', category: 'Food & Dining' },
      { description: 'Bus fare', amount: '2.75', category: 'Transportation' },
      { description: 'Movie ticket', amount: '15.00', category: 'Entertainment' },
    ];

    for (const expense of expenses) {
      await page.goto('/add');
      await page.fill('input[name="description"]', expense.description);
      await page.fill('input[name="amount"]', expense.amount);
      await page.fill('input[name="date"]', '2025-01-03');
      await page.selectOption('select[name="category"]', expense.category);
      await page.click('button[type="submit"]');
      await page.waitForURL('/');
    }

    // All expenses should be visible on dashboard
    await expect(page.locator('text=Coffee')).toBeVisible();
    await expect(page.locator('text=Bus fare')).toBeVisible();
    await expect(page.locator('text=Movie ticket')).toBeVisible();
  });

  test('should display correct month total', async ({ page }) => {
    // Add expenses for current month
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Groceries');
    await page.fill('input[name="amount"]', '75.25');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    await page.goto('/add');
    await page.fill('input[name="description"]', 'Gas');
    await page.fill('input[name="amount"]', '45.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Transportation');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Check total (should be $120.25)
    await expect(page.locator('text=$120.25')).toBeVisible();
  });

  test('should display month name in summary', async ({ page }) => {
    // Add an expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Test expense');
    await page.fill('input[name="amount"]', '10.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Should display "January" or "Jan" in month summary
    await expect(page.locator('text=/january|jan 2025/i')).toBeVisible();
  });

  test('should display category breakdown', async ({ page }) => {
    // Add expenses in different categories
    const expenses = [
      { description: 'Coffee', amount: '10.00', category: 'Food & Dining' },
      { description: 'Bus', amount: '5.00', category: 'Transportation' },
      { description: 'Coffee 2', amount: '5.00', category: 'Food & Dining' },
    ];

    for (const expense of expenses) {
      await page.goto('/add');
      await page.fill('input[name="description"]', expense.description);
      await page.fill('input[name="amount"]', expense.amount);
      await page.fill('input[name="date"]', '2025-01-03');
      await page.selectOption('select[name="category"]', expense.category);
      await page.click('button[type="submit"]');
      await page.waitForURL('/');
    }

    // Should show category breakdown section
    await expect(page.locator('text=/category.*breakdown|spending.*category/i')).toBeVisible();
    
    // Should show categories with amounts
    await expect(page.locator('text=Food & Dining')).toBeVisible();
    await expect(page.locator('text=Transportation')).toBeVisible();
    
    // Food & Dining should show $15.00 (75%)
    await expect(page.locator('text=$15.00')).toBeVisible();
    await expect(page.locator('text=/75%|75/i')).toBeVisible();
    
    // Transportation should show $5.00 (25%)
    await expect(page.locator('text=/25%|25/i')).toBeVisible();
  });

  test('should display expenses in reverse chronological order', async ({ page }) => {
    // Add expenses with different dates
    const expenses = [
      { description: 'Old expense', amount: '10.00', date: '2025-01-01' },
      { description: 'Recent expense', amount: '20.00', date: '2025-01-03' },
      { description: 'Middle expense', amount: '15.00', date: '2025-01-02' },
    ];

    for (const expense of expenses) {
      await page.goto('/add');
      await page.fill('input[name="description"]', expense.description);
      await page.fill('input[name="amount"]', expense.amount);
      await page.fill('input[name="date"]', expense.date);
      await page.selectOption('select[name="category"]', 'Food & Dining');
      await page.click('button[type="submit"]');
      await page.waitForURL('/');
    }

    // Get all expense descriptions
    const expenseTexts = await page.locator('text=/Old expense|Recent expense|Middle expense/').allTextContents();
    
    // Recent expense should appear first (at index 0 or near it)
    const recentIndex = expenseTexts.findIndex(text => text.includes('Recent'));
    const oldIndex = expenseTexts.findIndex(text => text.includes('Old'));
    
    expect(recentIndex).toBeLessThan(oldIndex);
  });

  test('should limit dashboard to recent 20 expenses', async ({ page }) => {
    // Add 25 expenses
    for (let i = 1; i <= 25; i++) {
      await page.goto('/add');
      await page.fill('input[name="description"]', `Expense ${i}`);
      await page.fill('input[name="amount"]', '10.00');
      await page.fill('input[name="date"]', '2025-01-03');
      await page.selectOption('select[name="category"]', 'Food & Dining');
      await page.click('button[type="submit"]');
      await page.waitForURL('/');
    }

    // Dashboard should only show 20 expenses
    const expenseCards = page.locator('[data-testid="expense-card"], .expense-card');
    const count = await expenseCards.count();
    expect(count).toBeLessThanOrEqual(20);

    // Should show "View All" link to see more
    await expect(page.locator('a[href="/expenses"]:has-text(/view all|see all/i)')).toBeVisible();
  });

  test('should filter expenses by current month only', async ({ page }) => {
    // Add expense from last month
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const lastMonthStr = lastMonth.toISOString().split('T')[0];

    await page.goto('/add');
    await page.fill('input[name="description"]', 'Last month expense');
    await page.fill('input[name="amount"]', '100.00');
    await page.fill('input[name="date"]', lastMonthStr);
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Add expense from current month
    await page.goto('/add');
    await page.fill('input[name="description"]', 'This month expense');
    await page.fill('input[name="amount"]', '50.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Transportation');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Dashboard should only show current month expense in summary
    const monthTotal = await page.locator('text=/total.*\\$|\\$[0-9,]+\\.\\d{2}/i').first().textContent();
    
    // Total should be $50.00, not $150.00
    expect(monthTotal).toContain('50.00');
    expect(monthTotal).not.toContain('150.00');
  });

  test('should format all currency values correctly', async ({ page }) => {
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Large amount');
    await page.fill('input[name="amount"]', '1234.56');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Shopping');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Should display formatted currency with commas and 2 decimals
    await expect(page.locator('text=$1,234.56')).toBeVisible();
  });

  test('should display expense date in readable format', async ({ page }) => {
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Date test');
    await page.fill('input[name="amount"]', '25.00');
    await page.fill('input[name="date"]', '2025-01-15');
    await page.selectOption('select[name="category"]', 'Utilities');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Should display date in readable format (e.g., "Jan 15, 2025" or "01/15/2025")
    await expect(page.locator('text=/jan.*15|15.*jan|01\\/15/i')).toBeVisible();
  });

  test('should update dashboard in real-time when adding expense', async ({ page }) => {
    // Start on dashboard
    await page.goto('/');
    await expect(page.locator('text=/no expenses|empty/i')).toBeVisible();

    // Add expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Real-time test');
    await page.fill('input[name="amount"]', '30.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Dashboard should immediately show the new expense
    await expect(page.locator('text=Real-time test')).toBeVisible();
    await expect(page.locator('text=$30.00')).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Add an expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Mobile test');
    await page.fill('input[name="amount"]', '20.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Dashboard should be visible and readable
    await expect(page.locator('text=Mobile test')).toBeVisible();
    
    // Navigation should be accessible
    await expect(page.locator('a[href="/add"]')).toBeVisible();
  });

  test('should handle zero expenses in category breakdown', async ({ page }) => {
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Single category');
    await page.fill('input[name="amount"]', '50.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Healthcare');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Should show Healthcare at 100%
    await expect(page.locator('text=Healthcare')).toBeVisible();
    await expect(page.locator('text=/100%|100/i')).toBeVisible();
  });

  test('should display expense count in summary', async ({ page }) => {
    // Add 3 expenses
    for (let i = 1; i <= 3; i++) {
      await page.goto('/add');
      await page.fill('input[name="description"]', `Expense ${i}`);
      await page.fill('input[name="amount"]', '10.00');
      await page.fill('input[name="date"]', '2025-01-03');
      await page.selectOption('select[name="category"]', 'Food & Dining');
      await page.click('button[type="submit"]');
      await page.waitForURL('/');
    }

    // Should show count of 3 expenses
    await expect(page.locator('text=/3.*expense|expense.*3/i')).toBeVisible();
  });

  test('should navigate to all expenses page', async ({ page }) => {
    // Add expenses
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Test expense');
    await page.fill('input[name="amount"]', '15.00');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');

    // Click View All link
    await page.click('a[href="/expenses"]:has-text(/view all|all expenses/i)');
    
    await expect(page).toHaveURL('/expenses');
    await expect(page.locator('text=Test expense')).toBeVisible();
  });
});
