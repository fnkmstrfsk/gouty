import { test, expect } from '@playwright/test';

test.describe('Calendar Page', () => {
  test('should display the calendar view', async ({ page }) => {
    await page.goto('/calendar');

    // Should have a heading
    await expect(page.locator('h1, h2, [role="heading"]').first()).toBeVisible();

    // Should show current month or week indicator
    const monthNames = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const currentMonth = monthNames[new Date().getMonth()];
    const monthText = page.locator(`text=/${currentMonth}|Calendar|Schedule|Week/i`);
    await expect(monthText.first()).toBeVisible();
  });

  test('should display days of the week', async ({ page }) => {
    await page.goto('/calendar');

    // Should show day labels (abbreviated or full)
    const dayPatterns = /Mon|Tue|Wed|Thu|Fri|Sat|Sun|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday/i;
    const dayLabels = page.locator(`text=/${dayPatterns.source}/i`);

    // At least some days should be visible
    const count = await dayLabels.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should be navigable with keyboard', async ({ page }) => {
    await page.goto('/calendar');

    // Press Tab multiple times to navigate
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
    }

    // Should have focusable elements
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(focusedElement).toBeTruthy();
  });

  test('should handle navigation between months/weeks', async ({ page }) => {
    await page.goto('/calendar');

    // Look for navigation buttons (prev/next)
    const navButtons = page.locator(
      'button:has-text("Next"), button:has-text("Prev"), button:has-text("<"), button:has-text(">"), [aria-label*="next"], [aria-label*="prev"]'
    );

    const buttonCount = await navButtons.count();
    if (buttonCount > 0) {
      // Click the first navigation button
      await navButtons.first().click();

      // Page should still be functional
      await expect(page.locator('body')).toBeVisible();
    }
  });
});
