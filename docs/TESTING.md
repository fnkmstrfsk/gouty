# Gouty Testing Documentation

## Overview

Gouty uses a comprehensive testing strategy with multiple layers:

- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Playwright
- **CI/CD**: GitHub Actions

## Test Scripts

```bash
# Run unit tests in watch mode
npm run test

# Run unit tests once
npm run test:run

# Run unit tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run all tests
npm run test:all
```

## Unit Tests

Located in `tests/unit/` and `src/**/*.test.{ts,tsx}`

### Configuration
- `vitest.config.ts` - Vitest configuration
- `tests/setup.tsx` - Test setup with Next.js mocks

### What's Tested
- **Chat utilities**: Message validation, formatting, creation
- **Recipe utilities**: Ingredient scaling, difficulty labels, time calculations
- **Data validation**: Schema compliance for recipes and messages

## E2E Tests

Located in `tests/e2e/`

### Configuration
- `playwright.config.ts` - Playwright configuration
- Runs against `http://localhost:3000`
- Tests on Chromium (desktop and mobile)

### Test Suites
- `home.spec.ts` - Home page navigation and display
- `chef-chat.spec.ts` - AI chef chat interface
- `calendar.spec.ts` - Calendar view and navigation

## CI/CD Pipeline

GitHub Actions workflow at `.github/workflows/test.yml`

### Jobs
1. **lint** - ESLint checks
2. **type-check** - TypeScript compilation
3. **unit-tests** - Vitest unit tests with coverage
4. **e2e-tests** - Playwright E2E tests
5. **build** - Next.js production build

### Artifacts
- Coverage reports uploaded on unit test completion
- Playwright reports and screenshots on E2E test completion/failure

## Writing New Tests

### Unit Test Example
```typescript
import { describe, it, expect } from 'vitest';

describe('MyFeature', () => {
  it('should do something', () => {
    const result = myFunction();
    expect(result).toBe(expectedValue);
  });
});
```

### E2E Test Example
```typescript
import { test, expect } from '@playwright/test';

test('should navigate to page', async ({ page }) => {
  await page.goto('/my-page');
  await expect(page.locator('h1')).toBeVisible();
});
```

## Environment Variables for Testing

Tests use mock environment variables defined in `tests/setup.tsx`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

For E2E tests, these can be set in CI secrets or `.env.test.local`.
