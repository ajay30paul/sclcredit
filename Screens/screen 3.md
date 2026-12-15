# Screen 3 — Offer Overview

## 1. Screen purpose

Present the customer's formally approved Sundaram Credit Line (SCL) offer after successful OTP authentication.

This screen must make the approved credit limit clear and help the customer understand the next step in the journey. It must distinguish the approved limit from the amount the customer chooses to withdraw.

## 2. Entry conditions

- The customer has successfully completed Screen 1 — Secure Link Landing.
- The customer has successfully completed Screen 2 — OTP Authentication.
- The application has access to the customer's current, formally approved SCL offer.

Do not display an assumed or unverified offer. If the approved offer cannot be retrieved, show an appropriate loading or retrieval-error state.

## 3. Screen content

### Primary offer information

- Identify the product as Sundaram Credit Line.
- Display the customer's **approved credit limit** as the primary information on the screen.
- Label the amount clearly as the approved limit.
- Explain briefly that this is the total approved facility limit, not the amount being withdrawn.
- Show a clear primary action to proceed with the credit-line journey.

### Higher-limit option

Include the prompt:

**Want more than the approved limit?**

This option allows the customer to request a higher total credit limit through reassessment.

Make it clear that:
- A higher limit is subject to reassessment and approval.
- Submitting a request does not mean the higher limit is approved.
- The current approved limit remains applicable unless a higher limit is formally approved.

The higher-limit action should navigate to Screen 4 — Higher Limit Request.

### Primary journey action

Provide a clear action to continue with the current approved offer. This action should navigate to Screen 5 — Withdrawal and Plan Selection.

## 4. Behaviour and interactions

1. Retrieve the current formally approved credit limit after successful authentication.
2. Show a loading state while offer information is being retrieved.
3. Display the approved limit only after it is successfully retrieved.
4. Selecting the primary continue action navigates to Screen 5 — Withdrawal and Plan Selection.
5. Selecting **Want more than the approved limit?** navigates to Screen 4 — Higher Limit Request.
6. Preserve the current approved offer when the customer enters the higher-limit request flow.
7. Do not replace the current approved limit with a requested amount or an unapproved reassessment result.

## 5. Business rules

- The displayed limit must be the latest formally approved credit limit available to the journey.
- The approved credit limit is the total facility limit.
- The withdrawal amount is a separate customer-selected value and must not be presented as the approved limit.
- A higher-limit request is a request for a higher total limit, not an additional amount to be added automatically.
- The existing approved limit remains valid for the current journey unless the system confirms a new formal approval.
- Do not invent interest rates, fees, charges, eligibility statements, expiry dates, or other offer terms.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Retrieving offer | Show progress; do not show placeholder values as real offer data. |
| Offer available | Display the approved credit limit and both journey actions. |
| Offer unavailable | Explain that the offer could not be retrieved; provide retry where supported. |
| No approved offer | Show a clear non-eligible/unavailable message only if that status is returned by the source system. Do not infer it from a retrieval failure. |
| Service/network error | Show a recoverable error and retry path where supported. |

## 7. UI and responsive guidance

- Design mobile-first, with the approved credit limit as the strongest visual element.
- Clearly separate the primary continue action from the higher-limit request option.
- Use concise supporting copy to distinguish the approved facility from a withdrawal.
- Use the existing project design system, tokens, typography, and components.
- Maintain accessible contrast, readable text, keyboard access, and WCAG AA.
- Do not introduce new global tokens or silently modify shared components.

## 8. Mock implementation guidance

If the offer service is unavailable:
- Use clearly identified mock offer data for prototype demonstration.
- Keep the mock approved limit configurable and separate from the withdrawal amount.
- Support offer-loading, available, unavailable, and service-error states.
- Do not present mock data as a real customer's approved offer.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Actual approved credit-limit values.
- Offer expiry or validity period.
- Interest rate, fees, charges, or other commercial terms.
- Eligibility criteria or reassessment rules for a higher limit.
- Whether the offer has additional product conditions.
- Backend service contract and error codes.

## 10. Completion criteria

- The screen is accessible only after successful OTP authentication.
- The latest formally approved credit limit is clearly displayed when available.
- The approved limit is explicitly distinguished from the withdrawal amount.
- The higher-limit option navigates to Screen 4.
- The primary continue action navigates to Screen 5.
- A higher-limit request never appears as an approved increase without formal approval.
- Loading, unavailable, and service-error states are testable.
- The screen is responsive and all visible actions work.
