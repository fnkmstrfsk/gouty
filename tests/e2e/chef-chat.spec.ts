import { test, expect } from '@playwright/test';

test.describe('Chef Chat Page', () => {
  test('should display the chef chat interface', async ({ page }) => {
    await page.goto('/chef');

    // Should have Chef Gouty branding
    await expect(page.locator('text=Chef Gouty').first()).toBeVisible();

    // Should have a message input area
    const inputArea = page.locator('input[placeholder*="Ask Chef Gouty"]');
    await expect(inputArea).toBeVisible();
  });

  test('should have a send button or submit mechanism', async ({ page }) => {
    await page.goto('/chef');

    // Should have a send button (the circular button with Send icon)
    const sendButton = page.locator('button').filter({ has: page.locator('svg') }).last();
    await expect(sendButton).toBeVisible();
  });

  test('should show placeholder or welcome message', async ({ page }) => {
    await page.goto('/chef');

    // Should have some instructional or welcome text
    const welcomeText = page.locator('text=/chef|gouty|ask|help|recipe/i');
    await expect(welcomeText.first()).toBeVisible();
  });

  test('should be accessible via keyboard', async ({ page }) => {
    await page.goto('/chef');

    // Tab to the input field
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Type a message
    const activeElement = page.locator(':focus');
    const tagName = await activeElement.evaluate((el) => el.tagName.toLowerCase());

    // Should be able to focus on interactive elements
    expect(['input', 'textarea', 'button', 'a']).toContain(tagName);
  });
});
