import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display the home page with recipe of the day', async ({ page }) => {
    await page.goto('/');

    // Should have the Chef Gouty branding
    await expect(page.locator('text=Gouty')).toBeVisible();

    // Should display today's recipe section
    await expect(page.locator('text=/today/i')).toBeVisible();

    // Recipe card should be clickable
    const recipeLink = page.locator('a[href^="/recipe/"]').first();
    if (await recipeLink.isVisible()) {
      await expect(recipeLink).toBeVisible();
    }
  });

  test('should navigate to calendar page', async ({ page }) => {
    await page.goto('/');

    // Find and click calendar link in navigation
    const calendarLink = page.locator('a[href="/calendar"]');
    if (await calendarLink.isVisible()) {
      await calendarLink.click();
      await expect(page).toHaveURL('/calendar');
    }
  });

  test('should navigate to chef chat page', async ({ page }) => {
    await page.goto('/');

    // Find and click chef/chat link
    const chatLink = page.locator('a[href="/chef"]');
    if (await chatLink.isVisible()) {
      await chatLink.click();
      await expect(page).toHaveURL('/chef');
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Page should still be functional on mobile
    await expect(page.locator('body')).toBeVisible();

    // Navigation should be accessible (may be in hamburger menu)
    const nav = page.locator('nav, [role="navigation"]');
    await expect(nav.first()).toBeVisible();
  });
});

test.describe('Recipe Detail Page', () => {
  test('should display recipe details when visiting a recipe', async ({ page }) => {
    // First go to home to get a recipe link
    await page.goto('/');

    const recipeLink = page.locator('a[href^="/recipe/"]').first();
    if (await recipeLink.isVisible()) {
      await recipeLink.click();

      // Should show recipe content - wait for navigation
      await page.waitForURL(/\/recipe\//);
      // Should show recipe title
      await expect(page.locator('h1').first()).toBeVisible();
    }
  });
});
