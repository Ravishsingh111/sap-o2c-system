# Test Report

## 1. Objective

This report records the test coverage for the KIIT Trading O2C Working System.

## 2. Test Environment

- Platform: Local browser-based web app
- Runtime: Node.js
- Test Mode: Local automated logic tests

## 3. Test Cases Executed

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC-01 | Create valid sales order | Sales order created successfully | Pass |
| TC-02 | Enter quantity as 0 | Validation error shown | Pass |
| TC-03 | Enter quantity greater than stock | Insufficient stock error shown | Pass |
| TC-04 | Move order from Open to Delivered | Delivery and PGI processed | Pass |
| TC-05 | Move order from Delivered to Billed | Billing document generated | Pass |
| TC-06 | Move order from Billed to Paid | Payment recorded and account cleared | Pass |
| TC-07 | Try invalid transition | System blocks invalid step | Pass |
| TC-08 | Calculate KPI summary | Correct counts and values returned | Pass |

## 4. Command Used

```bash
npm test
```

## 5. Result

The core O2C business logic passed all automated tests successfully.

## 6. Manual Validation Points

The following areas should also be checked manually during demo:

- all pages open correctly
- navigation works
- demo data loads
- reset works
- print view opens
- KPI values update after transactions
- activity feed logs new actions
