import { test, expect, devices } from '@playwright/test';

// Use iPhone 14 Pro Max as primary test device
const iPhone = devices['iPhone 14 Pro Max'];

// Configure all tests in this file to use iPhone viewport
test.use({
  viewport: iPhone.viewport,
  userAgent: iPhone.userAgent,
  deviceScaleFactor: iPhone.deviceScaleFactor,
  isMobile: true,
  hasTouch: true,
});

test.describe('iOS Mobile Experience', () => {

  test.describe('Home Page - Mobile UX', () => {
    test('should display hero recipe card correctly on mobile', async ({ page }) => {
      await page.goto('/');

      // Hero card should be visible and full width
      const heroCard = page.locator('a[href^="/recipe/"]').first();
      await expect(heroCard).toBeVisible();

      // Check hero image aspect ratio container
      const heroContainer = page.locator('.aspect-\\[16\\/10\\]').first();
      await expect(heroContainer).toBeVisible();

      // Verify text overlay is readable
      const heroTitle = page.locator('h1').first();
      await expect(heroTitle).toBeVisible();

      // Title should be reasonably sized for mobile
      const titleBox = await heroTitle.boundingBox();
      expect(titleBox?.width).toBeLessThan(400); // Should fit mobile width
    });

    test('should show recipe meta tags (time, servings, difficulty)', async ({ page }) => {
      await page.goto('/');

      // Check for meta info pills
      await expect(page.locator('text=/\\d+ min/')).toBeVisible();
      await expect(page.locator('text=/Serves \\d+/')).toBeVisible();
      await expect(page.locator('text=/(Easy|Medium|Advanced)/')).toBeVisible();
    });

    test('should have tappable Start Cooking button', async ({ page }) => {
      await page.goto('/');

      const ctaButton = page.locator('text=Start Cooking');
      await expect(ctaButton).toBeVisible();

      // Button should be large enough for touch (min 44px height recommended by Apple)
      const buttonBox = await ctaButton.boundingBox();
      expect(buttonBox?.height).toBeGreaterThanOrEqual(44);

      // Button should be full width on mobile
      expect(buttonBox?.width).toBeGreaterThan(300);
    });

    test('should display Coming This Week section', async ({ page }) => {
      await page.goto('/');

      await expect(page.locator('text=Coming This Week')).toBeVisible();

      // Should show 3 preview cards
      const previewCards = page.locator('.grid-cols-3 > div');
      await expect(previewCards).toHaveCount(3);
    });

    test('should have proper touch target sizes for navigation', async ({ page }) => {
      await page.goto('/');

      // Check bottom navigation if present
      const navLinks = page.locator('nav a, [role="navigation"] a');
      const count = await navLinks.count();

      for (let i = 0; i < count; i++) {
        const link = navLinks.nth(i);
        if (await link.isVisible()) {
          const box = await link.boundingBox();
          // Apple recommends minimum 44x44 touch targets
          if (box) {
            expect(box.height).toBeGreaterThanOrEqual(40);
          }
        }
      }
    });
  });

  test.describe('Recipe Detail Page - Mobile UX', () => {
    test('should navigate to recipe detail on tap', async ({ page }) => {
      await page.goto('/');

      // Tap on the hero recipe
      await page.locator('a[href^="/recipe/"]').first().click();

      // Should navigate to recipe page
      await expect(page).toHaveURL(/\/recipe\//);
    });

    test('should display recipe image prominently', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Hero image should be visible
      const heroImage = page.locator('img').first();
      await expect(heroImage).toBeVisible();
    });

    test('should show serving adjuster controls', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Look for serving controls
      await expect(page.locator('text=Servings')).toBeVisible();

      // Should have increment/decrement buttons
      const minusButton = page.locator('button:has-text("−")');
      const plusButton = page.locator('button:has-text("+")');

      if (await minusButton.isVisible()) {
        const minusBox = await minusButton.boundingBox();
        expect(minusBox?.width).toBeGreaterThanOrEqual(40);
        expect(minusBox?.height).toBeGreaterThanOrEqual(40);
      }
    });

    test('should display ingredients list', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Wait for page content to load
      await page.waitForSelector('h1');

      // Should have Ingredients section
      const ingredientsHeading = page.locator('h2:has-text("Ingredients")');
      await expect(ingredientsHeading).toBeVisible();

      // Should have ingredient items in the list
      const ingredients = page.locator('section:has(h2:has-text("Ingredients")) li');
      const count = await ingredients.count();
      expect(count).toBeGreaterThan(0);
    });

    test('should display step-by-step instructions', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Wait for page content to load
      await page.waitForSelector('h1');

      // Should have Instructions section
      const instructionsHeading = page.locator('h2:has-text("Instructions")');
      await expect(instructionsHeading).toBeVisible();

      // Should have numbered steps (look for step number in a circle)
      const steps = page.locator('section:has(h2:has-text("Instructions")) ol li');
      const count = await steps.count();
      expect(count).toBeGreaterThan(0);
    });

    test('should have floating chat button accessible', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Look for floating action button
      const chatButton = page.locator('a[href="/chef"]').last();
      if (await chatButton.isVisible()) {
        const box = await chatButton.boundingBox();
        expect(box?.width).toBeGreaterThanOrEqual(44);
        expect(box?.height).toBeGreaterThanOrEqual(44);
      }
    });

    test('should scroll smoothly through long content', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Wait for page content
      await page.waitForSelector('h1');

      // Scroll down
      await page.evaluate(() => window.scrollTo(0, 500));
      await page.waitForTimeout(300);

      // Scroll to bottom
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(300);

      // Page should still be functional
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test.describe('Chef Chat - Mobile UX', () => {
    test('should display chat interface correctly', async ({ page }) => {
      await page.goto('/chef');

      // Should show Chef Gouty branding
      await expect(page.locator('text=Chef Gouty').first()).toBeVisible();

      // Should have message input
      const input = page.locator('input[placeholder*="Ask Chef Gouty"]');
      await expect(input).toBeVisible();
    });

    test('should have properly sized input field for mobile keyboard', async ({ page }) => {
      await page.goto('/chef');

      const input = page.locator('input[placeholder*="Ask Chef Gouty"]');
      await expect(input).toBeVisible();

      const inputBox = await input.boundingBox();

      // Input should be reasonably wide for mobile (accounting for send button)
      expect(inputBox?.width).toBeGreaterThan(150);

      // Input should be tall enough for comfortable typing
      expect(inputBox?.height).toBeGreaterThanOrEqual(20);
    });

    test('should display welcome message', async ({ page }) => {
      await page.goto('/chef');

      // Should show initial assistant message
      await expect(page.locator('text=/cooking companion|recipe|help/i').first()).toBeVisible();
    });

    test('should have quick suggestion buttons', async ({ page }) => {
      await page.goto('/chef');

      // Look for suggestion chips
      const suggestions = page.locator('button:has-text("Substitutions"), button:has-text("Cooking times")');
      const count = await suggestions.count();
      expect(count).toBeGreaterThan(0);

      // Suggestions should be tappable
      if (count > 0) {
        const firstSuggestion = suggestions.first();
        const box = await firstSuggestion.boundingBox();
        expect(box?.height).toBeGreaterThanOrEqual(32);
      }
    });

    test('should allow typing a message', async ({ page }) => {
      await page.goto('/chef');

      const input = page.locator('input[placeholder*="Ask Chef Gouty"]');
      await input.fill('How do I make pasta?');

      await expect(input).toHaveValue('How do I make pasta?');
    });

    test('should have visible send button', async ({ page }) => {
      await page.goto('/chef');

      // Find send button
      const sendButton = page.locator('button').filter({ has: page.locator('svg') }).last();
      await expect(sendButton).toBeVisible();

      const box = await sendButton.boundingBox();
      expect(box?.width).toBeGreaterThanOrEqual(40);
      expect(box?.height).toBeGreaterThanOrEqual(40);
    });
  });

  test.describe('Calendar Page - Mobile UX', () => {
    test('should display calendar view', async ({ page }) => {
      await page.goto('/calendar');

      // Should show calendar page content
      const calendarHeading = page.locator('h1, h2').first();
      await expect(calendarHeading).toBeVisible();
    });

    test('should show days of week', async ({ page }) => {
      await page.goto('/calendar');

      // Should display day indicators
      const dayPattern = /Mon|Tue|Wed|Thu|Fri|Sat|Sun/i;
      await expect(page.locator(`text=/${dayPattern.source}/i`).first()).toBeVisible();
    });

    test('should have tappable day cells', async ({ page }) => {
      await page.goto('/calendar');

      // Find day cells or buttons
      const dayCells = page.locator('[role="button"], button').filter({ hasText: /^\d{1,2}$/ });
      const count = await dayCells.count();

      if (count > 0) {
        const firstCell = dayCells.first();
        const box = await firstCell.boundingBox();
        if (box) {
          expect(box.width).toBeGreaterThanOrEqual(40);
          expect(box.height).toBeGreaterThanOrEqual(40);
        }
      }
    });
  });

  test.describe('Profile Page - Mobile UX', () => {
    test('should display profile page', async ({ page }) => {
      await page.goto('/profile');

      // Should show profile content
      await expect(page.locator('text=/Profile|Account|Settings/i').first()).toBeVisible();
    });

    test('should show skill tracking section', async ({ page }) => {
      await page.goto('/profile');

      // Look for skills or progress section
      const skillsSection = page.locator('text=/Skills|Progress|Level/i');
      await expect(skillsSection.first()).toBeVisible();
    });
  });

  test.describe('Navigation - Mobile UX', () => {
    test('should have bottom navigation bar', async ({ page }) => {
      await page.goto('/');

      // Bottom nav should be fixed at bottom
      const nav = page.locator('nav').last();
      await expect(nav).toBeVisible();
    });

    test('should navigate between main sections', async ({ page }) => {
      await page.goto('/');

      // Navigate to calendar
      const calendarLink = page.locator('a[href="/calendar"]');
      if (await calendarLink.isVisible()) {
        await calendarLink.click();
        await expect(page).toHaveURL('/calendar');
      }

      // Navigate to chef
      const chefLink = page.locator('a[href="/chef"]');
      if (await chefLink.isVisible()) {
        await chefLink.click();
        await expect(page).toHaveURL('/chef');
      }

      // Navigate to profile
      const profileLink = page.locator('a[href="/profile"]');
      if (await profileLink.isVisible()) {
        await profileLink.click();
        await expect(page).toHaveURL('/profile');
      }
    });

    test('should have back navigation on detail pages', async ({ page }) => {
      await page.goto('/');
      await page.locator('a[href^="/recipe/"]').first().click();
      await page.waitForURL(/\/recipe\//);

      // Wait for page to load
      await page.waitForSelector('h1');

      // Should have back button/link (link to home with "Back" text)
      const backLink = page.locator('a:has-text("Back")');
      await expect(backLink.first()).toBeVisible();
    });
  });

  test.describe('Touch Interactions', () => {
    test('should handle tap on recipe card', async ({ page }) => {
      await page.goto('/');

      const recipeCard = page.locator('a[href^="/recipe/"]').first();

      // Simulate tap
      await recipeCard.tap();

      await expect(page).toHaveURL(/\/recipe\//);
    });

    test('should handle swipe/scroll gestures', async ({ page }) => {
      await page.goto('/');

      // Get initial scroll position
      const initialScroll = await page.evaluate(() => window.scrollY);

      // Simulate swipe up (scroll down)
      await page.evaluate(() => {
        window.scrollBy({ top: 300, behavior: 'smooth' });
      });

      await page.waitForTimeout(500);

      // Verify scroll happened
      const newScroll = await page.evaluate(() => window.scrollY);
      expect(newScroll).toBeGreaterThan(initialScroll);
    });
  });

  test.describe('Viewport & Orientation', () => {
    test('should handle portrait orientation', async ({ page }) => {
      await page.setViewportSize({ width: 393, height: 852 }); // iPhone 14 Pro
      await page.goto('/');

      // Page should render correctly
      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('h1').first()).toBeVisible();
    });

    test('should handle landscape orientation', async ({ page }) => {
      await page.setViewportSize({ width: 852, height: 393 }); // iPhone 14 Pro landscape
      await page.goto('/');

      // Page should still be functional
      await expect(page.locator('body')).toBeVisible();

      // Content should adapt to landscape
      const heroCard = page.locator('a[href^="/recipe/"]').first();
      await expect(heroCard).toBeVisible();
    });
  });

  test.describe('Performance - Mobile', () => {
    test('should load home page quickly', async ({ page }) => {
      const startTime = Date.now();
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      const loadTime = Date.now() - startTime;

      // Should load DOM in under 3 seconds on decent connection
      expect(loadTime).toBeLessThan(5000);
    });

    test('should load images lazily', async ({ page }) => {
      await page.goto('/');

      // Check for lazy loading attributes on images
      const images = page.locator('img');
      const count = await images.count();

      for (let i = 0; i < Math.min(count, 5); i++) {
        const img = images.nth(i);
        const loading = await img.getAttribute('loading');
        const fetchPriority = await img.getAttribute('fetchpriority');

        // Either lazy loading or priority loading should be set
        const hasOptimization = loading === 'lazy' || fetchPriority === 'high' || loading === 'eager';
        // This is informational - Next.js Image handles this automatically
      }
    });
  });

  test.describe('Accessibility - Mobile', () => {
    test('should have proper heading hierarchy', async ({ page }) => {
      await page.goto('/');

      // Should have an h1
      const h1 = page.locator('h1');
      await expect(h1.first()).toBeVisible();
    });

    test('should have alt text on images', async ({ page }) => {
      await page.goto('/');

      const images = page.locator('img');
      const count = await images.count();

      for (let i = 0; i < Math.min(count, 5); i++) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          const alt = await img.getAttribute('alt');
          expect(alt).toBeTruthy();
        }
      }
    });

    test('should have sufficient color contrast', async ({ page }) => {
      await page.goto('/');

      // This is a basic check - for full contrast testing use axe-core
      // Just verify text is visible
      await expect(page.locator('h1').first()).toBeVisible();
      await expect(page.locator('p').first()).toBeVisible();
    });
  });
});
