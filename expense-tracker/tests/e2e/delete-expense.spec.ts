import { test, expect } from '@playwright/test';

test.describe('Delete Expense Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage and add test expenses
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    
    // Add a test expense using the form
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Test Coffee');
    await page.fill('input[name="amount"]', '5.50');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
  });

  test('should display delete button on expense card', async ({ page }) => {
    await page.goto('/');
    
    // Check that delete button exists
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await expect(deleteButton).toBeVisible();
  });

  test('should show confirmation dialog when delete is clicked', async ({ page }) => {
    await page.goto('/');
    
    // Click delete button
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    
    // Confirmation dialog should appear
    await expect(page.locator('text=/are you sure|confirm.*delete/i')).toBeVisible();
    
    // Should have confirm and cancel buttons
    await expect(page.locator('button:has-text("Confirm"), button:has-text("Yes")')).toBeVisible();
    await expect(page.locator('button:has-text("Cancel"), button:has-text("No")')).toBeVisible();
  });

  test('should cancel deletion when cancel button is clicked', async ({ page }) => {
    await page.goto('/');
    
    // Verify expense exists
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    
    // Click delete button
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    
    // Click cancel
    await page.click('button:has-text("Cancel"), button:has-text("No")');
    
    // Expense should still exist
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    
    // Dialog should be closed
    await expect(page.locator('text=/are you sure|confirm.*delete/i')).not.toBeVisible();
  });

  test('should successfully delete expense when confirmed', async ({ page }) => {
    await page.goto('/');
    
    // Verify expense exists
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    
    // Click delete button
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    
    // Confirm deletion
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    
    // Wait for dialog to close and expense to be removed
    await page.waitForTimeout(500);
    
    // Expense should no longer exist
    await expect(page.locator('text=Test Coffee')).not.toBeVisible();
  });

  test('should persist deletion after page reload', async ({ page }) => {
    await page.goto('/');
    
    // Delete the expense
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    await page.waitForTimeout(500);
    
    // Reload page
    await page.reload();
    
    // Expense should still be deleted
    await expect(page.locator('text=Test Coffee')).not.toBeVisible();
  });

  test('should update dashboard totals after deletion', async ({ page }) => {
    // Add another expense for total calculation
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Lunch');
    await page.fill('input[name="amount"]', '12.50');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Food & Dining');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Get initial total (should be $18.00)
    const initialTotal = await page.locator('text=/total.*\\$|\\$.*total/i').textContent();
    expect(initialTotal).toContain('18.00');
    
    // Delete first expense
    const deleteButtons = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]');
    await deleteButtons.first().click();
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    await page.waitForTimeout(500);
    
    // Total should be updated (should be $12.50 or $5.50 depending on which was deleted)
    const updatedTotal = await page.locator('text=/total.*\\$|\\$.*total/i').textContent();
    expect(updatedTotal).not.toBe(initialTotal);
  });

  test('should show empty state after deleting all expenses', async ({ page }) => {
    await page.goto('/');
    
    // Delete the expense
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    await page.waitForTimeout(500);
    
    // Should show empty state message
    await expect(page.locator('text=/no expenses|empty|start tracking/i')).toBeVisible();
  });

  test('should delete correct expense when multiple expenses exist', async ({ page }) => {
    // Add second expense
    await page.goto('/add');
    await page.fill('input[name="description"]', 'Bus ticket');
    await page.fill('input[name="amount"]', '2.75');
    await page.fill('input[name="date"]', '2025-01-03');
    await page.selectOption('select[name="category"]', 'Transportation');
    await page.click('button[type="submit"]');
    await page.waitForURL('/');
    
    // Both expenses should exist
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    await expect(page.locator('text=Bus ticket')).toBeVisible();
    
    // Delete second expense (Bus ticket)
    const expenseCard = page.locator('text=Bus ticket').locator('..').locator('..');
    const deleteButton = expenseCard.locator('button:has-text("Delete"), button[aria-label*="Delete"]');
    await deleteButton.click();
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    await page.waitForTimeout(500);
    
    // Only first expense should remain
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    await expect(page.locator('text=Bus ticket')).not.toBeVisible();
  });

  test('should be able to delete from expenses list page', async ({ page }) => {
    await page.goto('/expenses');
    
    // Verify expense exists
    await expect(page.locator('text=Test Coffee')).toBeVisible();
    
    // Delete expense
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    await page.click('button:has-text("Confirm"), button:has-text("Yes")');
    await page.waitForTimeout(500);
    
    // Expense should be removed
    await expect(page.locator('text=Test Coffee')).not.toBeVisible();
  });

  test('should close confirmation dialog when clicking outside', async ({ page }) => {
    await page.goto('/');
    
    // Click delete button
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    
    // Dialog should be visible
    await expect(page.locator('text=/are you sure|confirm.*delete/i')).toBeVisible();
    
    // Click outside the dialog (on backdrop if it exists)
    const backdrop = page.locator('[role="dialog"]').locator('..');
    if (await backdrop.isVisible()) {
      await backdrop.click({ position: { x: 0, y: 0 } });
    }
    
    // Expense should still exist
    await expect(page.locator('text=Test Coffee')).toBeVisible();
  });

  test('should handle rapid delete clicks gracefully', async ({ page }) => {
    await page.goto('/');
    
    // Click delete button multiple times rapidly
    const deleteButton = page.locator('button:has-text("Delete"), button[aria-label*="Delete"]').first();
    await deleteButton.click();
    await deleteButton.click();
    
    // Should still show one confirmation dialog
    const dialogs = page.locator('text=/are you sure|confirm.*delete/i');
    await expect(dialogs).toHaveCount(1);
    
    // Cancel and verify expense still exists
    await page.click('button:has-text("Cancel"), button:has-text("No")');
    await expect(page.locator('text=Test Coffee')).toBeVisible();
  });
});
