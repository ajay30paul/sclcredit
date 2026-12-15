# Screen 6 — Repayment Configuration

## 1. Screen purpose

Help the customer configure and understand the repayment details for the plan selected on Screen 5 — Withdrawal and Plan Selection.

The screen must adapt to the selected plan:
- Short Term: fixed 12-month interest-only repayment, with the full principal and final month's interest due at maturity.
- Long Term: reducing-balance EMI repayment, using an eligible tenure of up to 60 months.

Show a transparent repayment breakdown using approved product calculations. Do not invent rates, amounts, dates, or charges.

## 2. Entry conditions

- The customer has completed Screen 5.
- A valid withdrawal amount is available.
- A repayment plan has been selected.
- The latest formally approved credit limit is available.
- If Long Term was selected, eligible tenure options must be available from the configured source.

Preserve the withdrawal amount and selected plan when the customer navigates back.

## 3. Screen content

### Shared information

Display:
- Selected withdrawal amount.
- Selected repayment plan.
- Applicable tenure.
- Repayment date selection, where supported by the product rules.
- A clear repayment summary based on the selected plan.

### Short Term configuration

For Short Term:
- Show the tenure as fixed at 12 months.
- Explain that monthly repayments are interest-only.
- Explain that the principal remains outstanding during the tenure.
- Highlight that month 12 requires repayment of the outstanding principal plus the final month's interest.
- Show the full 12-month repayment schedule.
- Show monthly interest based on the original principal, subject to the approved calculation rules.

The breakdown should distinguish monthly interest payments from the final maturity payment.

### Long Term configuration

For Long Term:
- Show eligible tenure options supplied by the configured source, up to a maximum of 60 months.
- Allow the customer to select one eligible tenure.
- Show the reducing-balance EMI repayment structure.
- Provide a repayment breakdown that includes, where the calculation source supports it:
  - Monthly EMI.
  - Principal component.
  - Interest component.
  - Closing principal balance.
  - Total interest.
  - Total repayment amount.

The principal must reduce as repayments are made, consistent with the approved amortisation calculation.

### Repayment date

Allow the customer to select a repayment date only according to the configured product rules and available dates. Do not invent a date range, due-day options, or cut-off rules.

## 4. Behaviour and interactions

1. Load the selected withdrawal amount and repayment plan from Screen 5.
2. If Short Term is selected, set the tenure to 12 months and show the interest-only schedule.
3. If Long Term is selected, retrieve eligible tenure options and require the customer to choose one.
4. Recalculate the repayment breakdown when the withdrawal amount or eligible Long Term tenure changes.
5. Allow repayment-date selection if the product configuration supports it.
6. Update all displayed repayment figures from the approved calculation source whenever a relevant input changes.
7. Clearly distinguish monthly payments from the final maturity payment for Short Term.
8. Preserve the customer's selections when navigating back and forward.
9. Continue to Screen 7 — Bank Account Selection only when all required configuration values are valid and calculations are available.

## 5. Business rules and calculation requirements

### Short Term

- Tenure is fixed at 12 months.
- Monthly payments are interest-only.
- Principal remains outstanding throughout the tenure.
- Month 12 payment includes the outstanding principal plus the final month's interest.
- Interest is calculated on the original principal each month, according to the approved product calculation rules.
- Display all 12 months in the repayment schedule.

### Long Term

- Repayment uses a reducing-balance EMI structure.
- Each monthly instalment includes principal and interest.
- Principal reduces as repayments are made.
- Tenure must be selected from eligible options supplied by the configured source.
- Maximum tenure is 60 months.
- Do not assume every tenure up to 60 months is eligible.

### General

- Use the approved interest rate, calculation conventions, rounding rules, and charges from the configured source.
- Recalculate when the withdrawal amount or tenure changes.
- Do not display illustrative figures as actual customer repayment commitments.
- Do not invent repayment dates, grace periods, fees, taxes, penalties, or prepayment terms.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Loading configuration | Show progress while eligible options or repayment calculations load. |
| Short Term selected | Show fixed 12-month tenure and full interest-only schedule. |
| Long Term selected | Show eligible tenure choices and require a valid selection. |
| Recalculating | Show progress and avoid presenting stale figures as current. |
| Repayment breakdown available | Display the current calculation and schedule. |
| No eligible tenure | Explain that no eligible tenure options were returned; prevent progression. |
| Calculation unavailable | Explain that repayment details cannot currently be calculated; do not fabricate values. |
| Invalid repayment date | Explain the date issue using configured product rules. |
| Service/network error | Show a recoverable error and retry path where supported. |

## 7. UI and responsive guidance

- Design mobile-first.
- Make the selected plan and tenure easy to identify.
- Give the repayment amount and schedule a clear hierarchy.
- For Short Term, make the month-12 maturity payment especially clear without obscuring the monthly interest payments.
- For Long Term, make the EMI and principal/interest split easy to understand.
- Use a responsive table or accessible stacked schedule for repayment details on smaller screens.
- Use existing design-system components, tokens, typography, spacing, and feedback patterns.
- Ensure keyboard accessibility, accessible data labels, readable focus states, and WCAG AA contrast.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If product calculation or eligibility services are unavailable:
- Use clearly identified mock data and mock calculation logic.
- Keep mock rates, amounts, and tenure options explicitly labelled as illustrative.
- Do not imply mock calculations are actual customer terms.
- Make both plan types, tenure selection, recalculation, and error states testable.
- Keep calculation logic isolated so it can be replaced by an approved service later.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Interest rates and rate type.
- Exact interest calculation convention and day-count basis.
- Rounding rules.
- Eligible Long Term tenure values.
- Repayment-date options and date constraints.
- Fees, taxes, charges, penalties, and other deductions.
- Any additional repayment or prepayment conditions.
- Backend calculation and eligibility service contracts.

## 10. Completion criteria

- The screen reflects the plan and withdrawal amount selected on Screen 5.
- Short Term displays a fixed 12-month interest-only schedule, including principal plus final interest at month 12.
- Long Term offers only configured eligible tenures up to 60 months.
- Long Term displays a reducing-balance EMI breakdown.
- Repayment figures update when relevant configuration changes.
- Repayment-date selection follows configured product rules.
- The customer cannot proceed with missing or invalid required configuration.
- Selections persist during back/forward navigation.
- Valid configuration continues to Screen 7 — Bank Account Selection.
- The screen is responsive and all visible controls work.
