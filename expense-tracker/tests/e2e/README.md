# E2E Tests - Expense Tracker

This directory contains end-to-end tests for the Expense Tracker application using Playwright.

## Test Files

### 1. add-expense.spec.ts
Tests the complete add expense flow including:
- Form display and field validation
- Successful expense creation
- Validation errors (negative amounts, zero, max limit, future dates, empty fields)
- Multiple expense addition
- Data persistence after reload
- Currency formatting
- Navigation

**Test Count**: 11 tests

### 2. delete-expense.spec.ts
Tests the delete expense functionality including:
- Delete button visibility
- Confirmation dialog behavior
- Cancel deletion flow
- Successful deletion
- Persistence after reload
- Dashboard total updates after deletion
- Empty state display
- Deleting specific expenses when multiple exist
- Delete from different pages
- Edge cases (rapid clicks, dialog dismissal)

**Test Count**: 12 tests

### 3. dashboard.spec.ts
Tests the dashboard display and functionality including:
- Empty state when no expenses
- Page title and navigation
- Recent expenses display
- Month total calculations
- Month name display
- Category breakdown with percentages
- Chronological ordering (newest first)
- 20 expense limit on dashboard
- Current month filtering
- Currency and date formatting
- Real-time updates
- Mobile responsiveness
- Expense count display
- Navigation to other pages

**Test Count**: 16 tests

## Running Tests

### Install Playwright Browsers (First Time Only)
```bash
npx playwright install
```

### Run All E2E Tests
```bash
npm run test:e2e
```

### Run Tests with UI Mode (Interactive)
```bash
npm run test:e2e:ui
```

### Run Specific Test File
```bash
npx playwright test tests/e2e/add-expense.spec.ts
```

### Run Tests in Headed Mode (See Browser)
```bash
npx playwright test --headed
```

### Debug a Specific Test
```bash
npx playwright test --debug tests/e2e/add-expense.spec.ts
```

## Test Strategy

All tests follow these principles:

1. **Isolation**: Each test starts with a clean slate (localStorage cleared)
2. **Realistic User Flows**: Tests simulate actual user interactions
3. **Comprehensive Coverage**: Tests cover happy paths, edge cases, and error scenarios
4. **Accessibility**: Tests use semantic selectors and check for proper ARIA attributes
5. **Mobile-Friendly**: Tests verify responsive behavior on mobile viewports

## Configuration

Tests are configured in `playwright.config.ts`:
- Base URL: `http://localhost:3000`
- Browser: Chromium
- Test directory: `./tests/e2e`
- Auto-starts dev server before tests
- Generates HTML report after test run

## CI/CD Integration

In CI environments:
- Retries failed tests up to 2 times
- Runs with single worker for stability
- Captures traces on first retry
- Uses existing server if available

## Test Data

Tests use predefined test data:
- Categories: Food & Dining, Transportation, Entertainment, Shopping, Healthcare, Utilities
- Dates: Primarily uses 2025-01-03 for consistency
- Amounts: Various amounts to test calculations (5.50, 10.00, 75.25, etc.)

## Debugging Tips

1. **Use UI Mode**: `npm run test:e2e:ui` provides visual debugging
2. **Take Screenshots**: Tests automatically capture screenshots on failure
3. **Check Trace**: Failed tests generate traces in `test-results/`
4. **Use Console Logs**: Check browser console output in headed mode
5. **Slow Down**: Add `--slow-mo=1000` to slow down test execution

## Coverage

Total E2E Test Coverage:
- **39 test cases** covering all major user flows
- Add expense: 11 tests
- Delete expense: 12 tests
- Dashboard display: 16 tests

All tests align with the acceptance criteria defined in the project specification.
