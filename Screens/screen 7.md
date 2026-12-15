# Screen 7 — Bank Account Selection

## 1. Screen purpose

Allow the customer to review and confirm the bank account that will be used for both SCL disbursement and repayment.

The customer's existing registered bank account should be preselected. The customer may discover or link another account through Account Aggregator (AA), if that capability is available in the product flow.

## 2. Entry conditions

- The customer has completed Screen 6 — Repayment Configuration.
- The withdrawal amount, repayment plan, tenure, and required repayment configuration are valid.
- The application can retrieve the customer's existing registered bank account.

## 3. Screen content

### Existing registered account

Display the existing registered bank account as the preselected option.

Show only the account information made available and approved for display, such as:
- Bank name.
- Masked account number.
- Account holder name, if provided by the source.

Clearly explain that the selected account will be used for:
- Credit-line disbursement.
- Repayment collection.

### Account Aggregator option

Provide an option to discover or link another bank account through Account Aggregator, if supported by the configured integration.

Explain briefly that the customer can use this option to connect an account for the journey. Do not invent consent wording, participating banks, data scopes, or provider-specific steps.

### Continue action

Provide a clear action to confirm the selected account and proceed to Screen 8 — Contract Summary.

## 4. Behaviour and interactions

1. Retrieve the customer's existing registered bank account.
2. Preselect the existing registered account by default.
3. Allow the customer to continue with the preselected account.
4. If AA account discovery/linking is available, allow the customer to initiate that flow.
5. Show appropriate loading, success, cancellation, and failure states for the AA flow.
6. If AA discovery fails or the customer cancels, retain the existing registered account as the selected account.
7. Allow the customer to select an alternative account only if the configured product rules and integration support that action.
8. Once the customer enters Screen 9 — Guided DDE Review, the account selection must be locked. Any account change must happen before entering DDE.
9. On confirmation, preserve the selected account and navigate to Screen 8 — Contract Summary.

## 5. Business rules

- The existing registered bank account is preselected.
- The selected account is used for both disbursement and repayment.
- AA discovery/linking is optional and only available if supported.
- AA cancellation or failure must not erase or replace the existing registered account.
- Do not imply that an AA-linked account is automatically approved for use unless the source confirms it.
- Account selection is locked after the customer enters DDE.
- Do not display full account numbers or sensitive banking credentials.
- Do not invent bank eligibility, verification, penny-drop, or mandate rules on this screen.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Loading registered account | Show progress; do not show invented account details. |
| Registered account available | Display the masked account and preselect it. |
| Registered account unavailable | Explain that the account could not be retrieved; prevent confirmation until resolved. |
| AA flow available | Allow the customer to start account discovery/linking. |
| AA loading | Show progress and prevent duplicate initiation. |
| AA success | Show returned account choices only if the integration supplies them. |
| AA cancelled | Return to the screen with the existing registered account retained. |
| AA failed | Show an error and retain the existing registered account. |
| Account confirmed | Preserve the selected account and continue to Screen 8. |

## 7. UI and responsive guidance

- Design mobile-first.
- Present the registered account as the default selected option.
- Make it clear that the same account is used for disbursement and repayment.
- Mask sensitive account information.
- Visually distinguish account selection from the optional AA action.
- Use existing design-system selection components, typography, spacing, buttons, and feedback patterns.
- Ensure accessible selection states, keyboard support, readable error messages, and WCAG AA contrast.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If the banking or AA integration is unavailable:
- Use clearly identified mock registered-account data.
- Simulate AA loading, success, cancellation, and failure states.
- Do not claim that a real bank account has been connected or verified.
- Retain the registered account after mock AA cancellation or failure.
- Keep account data and selection state separate from DDE and NACH mandate state.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Bank name and account details.
- Whether multiple registered accounts exist.
- Which alternative accounts are eligible.
- AA provider, participating institutions, consent details, and data scope.
- Account verification requirements.
- Whether an AA-linked account can replace the registered account.
- Any banking authentication or penny-drop process on this screen.

## 10. Completion criteria

- The existing registered account is retrieved and preselected.
- Sensitive account information is masked.
- The same selected account is identified for disbursement and repayment.
- AA discovery/linking is optional and only shown when supported.
- AA cancellation or failure retains the existing registered account.
- The selected account is preserved when continuing to Screen 8.
- Account selection cannot be changed after entering DDE.
- The screen is responsive and all visible controls work.
