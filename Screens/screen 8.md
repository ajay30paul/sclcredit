# Screen 8 — Contract Summary

## 1. Screen purpose

Give the customer a final, consolidated opportunity to review the SCL configuration before entering the guided Digital Document Execution (DDE) journey.

The summary must reflect the latest confirmed values from the preceding screens. It is a review screen, not the legal agreement itself.

## 2. Entry conditions

- The customer has completed Screen 7 — Bank Account Selection.
- The withdrawal amount and repayment plan are valid.
- Repayment configuration is complete.
- A bank account has been selected and confirmed.
- Any higher credit limit is reflected only if it has been formally approved.

## 3. Screen content

Present a read-only summary of the customer's current configuration, including the available confirmed details:

### Credit facility
- Product name: Sundaram Credit Line.
- Latest formally approved credit limit.
- Selected withdrawal amount.

### Repayment plan
- Selected plan: Short Term or Long Term.
- Tenure.
- Repayment structure.
- Repayment date, if configured.
- Repayment summary and figures returned by the approved calculation source.

For Short Term, distinguish monthly interest-only payments from the principal plus final interest due at month 12.

For Long Term, show the EMI and repayment summary based on the confirmed reducing-balance calculation.

### Bank account
- Bank name.
- Masked account number.
- Account holder name, if supplied.
- A clear note that this account is selected for both disbursement and repayment.

Do not show unavailable values as though they are confirmed.

## 4. Behaviour and interactions

1. Load the latest saved configuration from the preceding screens.
2. Display the configuration as read-only summary information.
3. Provide an **Edit** action for each editable section, routing the customer back to the relevant earlier screen.
4. When the customer edits a value, preserve other valid inputs where possible and recalculate dependent values as required.
5. When the customer returns to this screen, refresh the summary from the latest saved configuration.
6. Provide a primary action to continue to Screen 9 — Guided DDE Review.
7. On continuing, pass the confirmed configuration into the DDE journey.
8. Once the customer enters DDE, lock bank account selection. Any account change must be completed before entering DDE.

## 5. Business rules

- The summary must reflect the latest confirmed configuration, not stale values.
- The approved credit limit must be the latest formally approved limit.
- A requested but unapproved higher limit must never appear as the approved limit.
- The withdrawal amount must remain distinct from the approved credit limit.
- Repayment figures must come from the approved calculation source or be clearly identified as mock values in the prototype.
- The selected bank account is used for both disbursement and repayment.
- This screen must not replace, paraphrase, or modify the legal agreement.
- Do not invent interest rates, charges, taxes, dates, terms, or account details.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Loading summary | Show progress while the latest saved configuration is loaded. |
| Summary ready | Display all available confirmed configuration details. |
| Missing required data | Identify the missing section and prevent progression to DDE. |
| Stale or changed data | Refresh affected summary values and dependent calculations. |
| Edit in progress | Return to the relevant earlier screen and preserve valid selections. |
| Summary refreshed | Show the updated values after the customer returns. |
| Service/network error | Show a recoverable error; do not proceed with an unverified summary. |

## 7. UI and responsive guidance

- Design mobile-first with clearly separated summary sections.
- Make the approved limit, withdrawal amount, repayment plan, and bank account easy to scan.
- Use clear labels and formatted values; avoid presenting the summary as a dense legal document.
- Keep Edit actions close to the section they affect.
- Make the primary action to begin DDE distinct and clear.
- Use existing design-system components, tokens, typography, spacing, and interaction patterns.
- Ensure keyboard accessibility, readable focus states, and WCAG AA contrast.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If backend data or calculation services are unavailable:
- Use the saved prototype state as the source of truth.
- Clearly identify illustrative or mock repayment figures.
- Ensure edits update the shared state and the summary reflects those updates.
- Do not fabricate customer identity, bank details, offer terms, or legal clauses.
- Keep the summary and DDE review data in sync.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Exact commercial terms and charges.
- Final legal agreement wording.
- Additional customer or account details not returned by the source.
- Whether any fields become non-editable before DDE for reasons beyond the confirmed account-selection lock.
- Backend persistence and versioning behaviour.

## 10. Completion criteria

- The screen displays the latest confirmed SCL configuration.
- Approved limit and withdrawal amount are clearly distinguished.
- The selected plan, tenure, repayment details, and bank account are accurately summarised.
- Edit actions return to the appropriate earlier screens.
- Updated values and dependent calculations are reflected when the customer returns.
- Missing or unverified required data blocks progression.
- Continuing navigates to Screen 9 — Guided DDE Review.
- The screen is responsive and all visible controls work.
