# Screen 5 — Withdrawal and Plan Selection

## 1. Screen purpose

Allow the customer to choose how much of their approved Sundaram Credit Line (SCL) they want to withdraw and select a repayment plan.

The customer must be able to enter a withdrawal amount within the permitted range and compare the two available plan types before continuing to repayment configuration.

## 2. Entry conditions

- The customer has successfully completed OTP authentication.
- The current formally approved credit limit is available.
- If the customer requested a higher limit on Screen 4, use the updated limit only if a higher limit was formally approved.
- If the higher-limit request is pending, declined, or unsuccessful, continue using the existing approved limit.

## 3. Screen content

### Approved limit

- Display the latest formally approved credit limit.
- Clearly label it as the total approved SCL facility limit.
- Do not confuse the approved limit with the amount being withdrawn.

### Withdrawal amount

Provide a numeric amount input for the customer to choose the amount they want to withdraw.

Display the permitted range:
- Minimum withdrawal: 5% of the latest formally approved credit limit.
- Maximum withdrawal: 100% of the latest formally approved credit limit.

Show the entered withdrawal amount clearly and provide validation feedback when it is outside the permitted range.

### Repayment plan selection

Present two selectable plan options:

**Short Term**
- Fixed tenure of 12 months.
- Monthly interest-only repayments.
- Principal remains outstanding during the tenure.
- At month 12, the customer pays the outstanding principal plus the final month's interest.

**Long Term**
- Reducing-balance EMI repayment.
- Each monthly instalment includes principal and interest.
- Principal reduces as repayments are made.
- Tenure is selected from the eligible options, up to a maximum of 60 months.

Do not invent interest rates, EMI amounts, charges, or eligible tenure values.

## 4. Behaviour and interactions

1. Load and display the latest formally approved credit limit.
2. Calculate the minimum withdrawal as 5% of that approved limit.
3. Set the maximum withdrawal as 100% of that approved limit.
4. Allow the customer to enter or adjust the withdrawal amount.
5. Validate the amount against the permitted minimum and maximum.
6. Require the customer to select either Short Term or Long Term.
7. For Short Term, retain the fixed 12-month tenure.
8. For Long Term, continue to Screen 6 to select from the eligible tenure options and configure the repayment date.
9. Preserve the withdrawal amount and selected plan when navigating forward or back.
10. Continue to Screen 6 — Repayment Configuration only when the withdrawal amount and plan selection are valid.

## 5. Business rules and validation

- Minimum withdrawal = 5% of the latest formally approved credit limit.
- Maximum withdrawal = 100% of the latest formally approved credit limit.
- The calculation must use the latest formally approved limit, not a requested or pending higher limit.
- The withdrawal amount must be numeric and within the permitted range.
- Do not silently change an invalid amount to the minimum or maximum.
- Short Term tenure is fixed at 12 months.
- Long Term tenure must come from the eligible tenure options returned by the configured source and must not exceed 60 months.
- Do not assume every tenure between 1 and 60 months is eligible.
- Do not calculate or display repayment amounts until the required rate, charges, and repayment rules are available from an approved source.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Loading approved limit | Show progress; do not calculate the range from placeholder data. |
| Ready | Display approved limit, withdrawal input, permitted range, and plan options. |
| Empty withdrawal | Prompt the customer to enter an amount. |
| Below minimum | Show the calculated minimum and explain that the amount is too low. |
| Above maximum | Show the approved-limit maximum and explain that the amount is too high. |
| Valid withdrawal | Allow the customer to select/continue with a repayment plan. |
| No plan selected | Prompt the customer to select Short Term or Long Term. |
| Limit unavailable | Block progression and show a retrieval error. |
| Service/network error | Show a recoverable error and retry path where supported. |

## 7. UI and responsive guidance

- Design mobile-first.
- Make the approved limit and withdrawal amount visually distinct.
- Show the minimum and maximum withdrawal range close to the amount input.
- Present Short Term and Long Term as clearly differentiated selectable options.
- Explain the key repayment difference in concise language without overcrowding the screen.
- Use existing design-system inputs, selection cards/components, buttons, typography, spacing, and feedback patterns.
- Ensure selected, focused, disabled, and error states are accessible.
- Maintain WCAG AA contrast and suitable touch targets.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If approved-limit or plan-eligibility services are unavailable:
- Use clearly identified mock data.
- Keep the approved limit configurable.
- Derive the 5% minimum and 100% maximum from the mock approved limit.
- Provide mock eligible Long Term tenures only when clearly marked as illustrative.
- Do not fabricate interest rates, charges, or repayment amounts.
- Keep validation and selection behaviour testable.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Actual approved credit-limit values.
- Currency rounding rules for the 5% minimum.
- Interest rates and rate calculation conventions.
- Charges, fees, taxes, or other deductions.
- Exact eligible Long Term tenure options.
- Any minimum/maximum tenure other than the stated maximum of 60 months.
- Whether the withdrawal is disbursed in one transaction or another arrangement.

## 10. Completion criteria

- The latest formally approved credit limit is displayed.
- The minimum withdrawal is calculated as 5% of that limit.
- The maximum withdrawal is 100% of that limit.
- The customer cannot continue with an amount outside the permitted range.
- The customer must select Short Term or Long Term.
- Short Term is fixed at 12 months.
- Long Term uses eligible tenure options and does not exceed 60 months.
- The withdrawal amount and plan selection persist when navigating.
- Valid selections continue to Screen 6 — Repayment Configuration.
- The screen is responsive and all visible controls work.
