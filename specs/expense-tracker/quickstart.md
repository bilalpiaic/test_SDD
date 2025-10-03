# Expense Tracker - Quickstart Validation Guide

**Feature**: expense-tracker  
**Purpose**: Step-by-step validation of all functional requirements  
**Duration**: ~10 minutes

## Prerequisites

- ✅ Node.js 18+ installed
- ✅ npm or pnpm installed
- ✅ Modern web browser (Chrome, Firefox, Safari, or Edge)

## Setup (2 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Application
Navigate to [http://localhost:3000](http://localhost:3000)

**Expected**: Dashboard loads with empty state

---

## Validation Tests

### Test 1: Empty State Display ✓
**Requirement**: FR-024, FR-025

**Steps**:
1. Open dashboard at http://localhost:3000
2. Observe initial state

**Expected Results**:
- [ ] Empty state message displayed
- [ ] "Add Your First Expense" button visible
- [ ] Total amount shows: $0.00
- [ ] Expense count shows: 0
- [ ] No expense list visible
- [ ] Month label shows current month (e.g., "January 2025")

**Actual**: ___________

---

### Test 2: Add Valid Expense ✓
**Requirement**: FR-001, FR-002, FR-003, FR-005, FR-007

**Steps**:
1. Click "Add Expense" or "Add Your First Expense"
2. Fill in form:
   - Amount: `45.99`
   - Date: Today's date (use date picker)
   - Category: Select "Groceries"
   - Description: `Weekly shopping at Whole Foods`
3. Click "Add Expense" button

**Expected Results**:
- [ ] Success message appears: "Expense added successfully"
- [ ] Redirected to dashboard
- [ ] New expense appears in list with:
  - Amount: $45.99
  - Date: Today (or "Today")
  - Category: Groceries
  - Description: Weekly shopping at Whole Foods
- [ ] Total amount updated: $45.99
- [ ] Expense count: 1
- [ ] Category breakdown shows: Groceries $45.99 (100%)

**Actual**: ___________

---

### Test 3: Add Expense Without Description ✓
**Requirement**: FR-006 (optional description)

**Steps**:
1. Click "Add Expense"
2. Fill in form:
   - Amount: `12.50`
   - Date: Today
   - Category: "Transportation"
   - Description: Leave blank
3. Submit form

**Expected Results**:
- [ ] Form submits successfully
- [ ] No error for missing description
- [ ] Expense appears in list without description

**Actual**: ___________

---

### Test 4: Validation - Negative Amount ✓
**Requirement**: FR-002

**Steps**:
1. Click "Add Expense"
2. Fill in form:
   - Amount: `-10.00`
   - Date: Today
   - Category: "Groceries"
3. Submit form

**Expected Results**:
- [ ] Form does NOT submit
- [ ] Error message displayed: "Amount must be greater than $0"
- [ ] Input field highlighted
- [ ] User remains on form

**Actual**: ___________

---

### Test 5: Validation - Future Date ✓
**Requirement**: FR-004

**Steps**:
1. Click "Add Expense"
2. Fill in form:
   - Amount: `25.00`
   - Date: Tomorrow's date or any future date
   - Category: "Dining Out"
3. Submit form

**Expected Results**:
- [ ] Form does NOT submit
- [ ] Error message displayed: "Date cannot be in the future"
- [ ] Date field highlighted
- [ ] User remains on form

**Actual**: ___________

---

### Test 6: Validation - Amount Over Maximum ✓
**Requirement**: FR-002 (≤ $999,999.99)

**Steps**:
1. Click "Add Expense"
2. Fill in form:
   - Amount: `1000000.00`
   - Date: Today
   - Category: "Other"
3. Submit form

**Expected Results**:
- [ ] Form does NOT submit
- [ ] Error message displayed: "Amount cannot exceed $999,999.99"
- [ ] Amount field highlighted

**Actual**: ___________

---

### Test 7: Multiple Expenses with Dashboard Totals ✓
**Requirement**: FR-018, FR-019, FR-020, FR-021, FR-022

**Steps**:
1. Add 5 different expenses:
   - $100.00, Groceries
   - $50.00, Dining Out
   - $30.00, Transportation
   - $75.00, Entertainment
   - $45.00, Groceries
2. Return to dashboard

**Expected Results**:
- [ ] All 5 expenses visible in recent list
- [ ] Total amount: $300.00
- [ ] Expense count: 5
- [ ] Category breakdown shows:
  - Groceries: $145.00 (48%)
  - Dining Out: $50.00 (17%)
  - Entertainment: $75.00 (25%)
  - Transportation: $30.00 (10%)
- [ ] Percentages add up to 100%
- [ ] Categories sorted by amount (descending)

**Actual**: ___________

---

### Test 8: Date Formatting ✓
**Requirement**: FR-017

**Steps**:
1. Add expense dated today
2. Add expense dated yesterday
3. Add expense dated 10 days ago
4. View dashboard

**Expected Results**:
- [ ] Today's expense shows: "Today"
- [ ] Yesterday's expense shows: "Yesterday"
- [ ] 10-day-old expense shows: MM/DD/YYYY format (e.g., "12/24/2024")

**Actual**: ___________

---

### Test 9: Delete Expense with Confirmation ✓
**Requirement**: FR-008, FR-009, FR-010

**Steps**:
1. Navigate to dashboard with expenses
2. Click "Delete" button on first expense
3. Observe confirmation dialog

**Expected Results**:
- [ ] Confirmation dialog appears
- [ ] Message: "Are you sure you want to delete this expense?"
- [ ] Two buttons: "Cancel" and "Confirm"

**Step 4**: Click "Cancel"

**Expected Results**:
- [ ] Dialog closes
- [ ] Expense remains in list
- [ ] No changes to totals

**Step 5**: Click "Delete" again, then click "Confirm"

**Expected Results**:
- [ ] Expense removed from list
- [ ] Success message: "Expense deleted successfully"
- [ ] Total amount recalculated (decreased)
- [ ] Expense count decreased by 1
- [ ] Category breakdown updated

**Actual**: ___________

---

### Test 10: Recent 20 Expenses Limit ✓
**Requirement**: FR-013, FR-014

**Steps**:
1. Add 25 expenses (use quick test data script if available)
2. Navigate to dashboard

**Expected Results**:
- [ ] Only 20 most recent expenses displayed
- [ ] "View All" button is visible
- [ ] Expenses ordered by date (most recent first)

**Step 3**: Click "View All" button

**Expected Results**:
- [ ] Navigate to /expenses page
- [ ] All 25 expenses displayed
- [ ] Still ordered by date

**Actual**: ___________

---

### Test 11: Current Month Filter ✓
**Requirement**: FR-018, FR-019, FR-020

**Steps**:
1. Manually add test data to localStorage (if test helper available):
   - 3 expenses from current month
   - 2 expenses from last month
2. Refresh dashboard

**Expected Results**:
- [ ] Total amount shows only current month expenses
- [ ] Expense count shows only current month (3)
- [ ] Category breakdown includes only current month
- [ ] All 5 expenses appear in "View All" list
- [ ] Dashboard clearly labeled with current month

**Actual**: ___________

---

### Test 12: Currency Formatting ✓
**Requirement**: FR-016

**Steps**:
1. Add expenses with various amounts:
   - 5
   - 5.5
   - 5.99
   - 0.01
   - 999999.99
2. View dashboard

**Expected Results**:
- [ ] $5 displays as: $5.00
- [ ] $5.5 displays as: $5.50
- [ ] $5.99 displays as: $5.99
- [ ] $0.01 displays as: $0.01
- [ ] $999999.99 displays as: $999,999.99 (with comma)

**Actual**: ___________

---

### Test 13: Data Persistence ✓
**Requirement**: FR-028, FR-029, FR-030

**Steps**:
1. Add 3 expenses
2. Note the total amount
3. Refresh browser (F5 or Cmd+R)

**Expected Results**:
- [ ] All 3 expenses still displayed
- [ ] Total amount unchanged
- [ ] No data loss
- [ ] Dashboard loads with saved data

**Step 4**: Close browser tab, reopen application

**Expected Results**:
- [ ] Data still persists
- [ ] Expenses still available

**Actual**: ___________

---

### Test 14: Browser Storage Scope ✓
**Requirement**: FR-030 (single device)

**Steps**:
1. Add expenses in Chrome
2. Open application in Firefox
3. Open application in private/incognito mode

**Expected Results**:
- [ ] Firefox shows empty state (different browser)
- [ ] Incognito shows empty state (different storage)
- [ ] Data is browser-specific, not synced

**Actual**: ___________

---

## Performance Validation

### Test 15: Dashboard Load Performance ✓
**Requirement**: NFR-002

**Steps**:
1. Clear localStorage
2. Add 100 expenses
3. Navigate to dashboard
4. Measure load time (use browser DevTools Performance tab)

**Expected Results**:
- [ ] Dashboard loads in < 2 seconds
- [ ] No visible lag
- [ ] Smooth rendering

**Actual**: ___________

---

### Test 16: Add Expense Performance ✓
**Requirement**: NFR-001

**Steps**:
1. Time yourself adding a complete expense
2. From clicking "Add Expense" to form submission

**Expected Results**:
- [ ] Can be completed in < 30 seconds
- [ ] Form is responsive
- [ ] No delays

**Actual**: ___________

---

### Test 17: Large Dataset Performance ✓
**Requirement**: NFR-005 (1000+ expenses)

**Steps**:
1. Load test data with 1000 expenses (use test script)
2. Navigate dashboard
3. Test filtering, calculations

**Expected Results**:
- [ ] Dashboard loads without lag
- [ ] Calculations complete in < 500ms
- [ ] Smooth scrolling in "View All"
- [ ] No browser freezing

**Actual**: ___________

---

## Responsive Design Validation

### Test 18: Mobile View ✓
**Requirement**: NFR-003

**Steps**:
1. Open DevTools (F12)
2. Toggle device emulation (mobile)
3. Test on iPhone 12 Pro size
4. Navigate all pages

**Expected Results**:
- [ ] Dashboard adapts to mobile width
- [ ] Form is usable on mobile
- [ ] Buttons are touch-friendly (min 44x44px)
- [ ] No horizontal scrolling
- [ ] Text is readable

**Actual**: ___________

---

### Test 19: Tablet View ✓
**Requirement**: NFR-003

**Steps**:
1. Test on iPad size (768px wide)
2. Navigate all pages

**Expected Results**:
- [ ] Layout optimizes for tablet
- [ ] Components use available space well
- [ ] Touch interactions work

**Actual**: ___________

---

## Accessibility Validation

### Test 20: Keyboard Navigation ✓
**Requirement**: Constitution VII (Accessibility)

**Steps**:
1. Use only keyboard (no mouse)
2. Press Tab to navigate form
3. Use Enter to submit
4. Use arrow keys in dropdowns

**Expected Results**:
- [ ] All interactive elements reachable via Tab
- [ ] Focus indicators visible
- [ ] Logical tab order
- [ ] Can submit form with Enter
- [ ] Can operate dropdowns with keyboard

**Actual**: ___________

---

### Test 21: Screen Reader (Optional) ✓
**Requirement**: Constitution VII (Accessibility)

**Steps**:
1. Enable screen reader (VoiceOver, NVDA, or JAWS)
2. Navigate dashboard
3. Navigate form

**Expected Results**:
- [ ] All content announced
- [ ] Form labels read correctly
- [ ] Error messages announced
- [ ] Button purposes clear

**Actual**: ___________

---

## Summary

### Results

| Test | Status | Notes |
|------|--------|-------|
| 1. Empty State | ⬜ | |
| 2. Add Valid Expense | ⬜ | |
| 3. Optional Description | ⬜ | |
| 4. Negative Amount Validation | ⬜ | |
| 5. Future Date Validation | ⬜ | |
| 6. Max Amount Validation | ⬜ | |
| 7. Multiple Expenses | ⬜ | |
| 8. Date Formatting | ⬜ | |
| 9. Delete with Confirmation | ⬜ | |
| 10. Recent 20 Limit | ⬜ | |
| 11. Current Month Filter | ⬜ | |
| 12. Currency Formatting | ⬜ | |
| 13. Data Persistence | ⬜ | |
| 14. Browser Storage Scope | ⬜ | |
| 15. Dashboard Load Perf | ⬜ | |
| 16. Add Expense Perf | ⬜ | |
| 17. Large Dataset Perf | ⬜ | |
| 18. Mobile Responsive | ⬜ | |
| 19. Tablet Responsive | ⬜ | |
| 20. Keyboard Navigation | ⬜ | |
| 21. Screen Reader | ⬜ | |

### Completion

- **Total Tests**: 21
- **Passed**: ___
- **Failed**: ___
- **Date Completed**: ___________
- **Tester**: ___________

---

## Troubleshooting

### Issue: Expenses not persisting
**Solution**: Check browser console for localStorage errors. Ensure not in private/incognito mode.

### Issue: Dashboard shows wrong month
**Solution**: Check system date/time. Verify month calculation logic in code.

### Issue: Validation not working
**Solution**: Check browser console for JavaScript errors. Verify Zod schemas loaded.

### Issue: Performance slow with many expenses
**Solution**: Check if debouncing is working. Verify calculations are memoized.

---

**Quickstart Complete**: Use this guide to validate all features after implementation.
