# Screen 4 — Higher Limit Request

## 1. Screen purpose

Allow the customer to request a higher total Sundaram Credit Line (SCL) limit than the currently approved limit.

The screen must capture the customer's desired total credit limit and clearly explain that the request is subject to reassessment. A requested amount must never be represented as approved.

## 2. Entry conditions

- The customer has successfully authenticated.
- Screen 3 — Offer Overview has displayed the current formally approved credit limit.
- The customer has selected **Want more than the approved limit?**

Retain the current approved limit throughout this flow.

## 3. Screen content

Show:
- The current approved credit limit, clearly labelled.
- A short explanation that the customer can request a higher total limit for reassessment.
- An input for the **desired total credit limit**.
- A clear distinction between the current approved limit and the requested total limit.
- A primary action to submit the request for reassessment.
- A secondary action to go back to the current offer.

The input represents the desired total limit, not the additional amount over the current limit.

## 4. Behaviour and interactions

1. Display the latest current approved limit supplied by the offer source.
2. Allow the customer to enter a desired total credit limit.
3. Validate the entered value against the configured product rules, if those rules are available.
4. Prevent submission when the value is empty, invalid, or not higher than the current approved limit.
5. When the customer submits, show a processing state and prevent duplicate submissions.
6. Display the reassessment outcome only when a result is returned by the configured service.
7. If the request is approved, update the approved limit only after formal approval is confirmed by the source system.
8. If the request is declined or remains pending, retain the existing approved limit.
9. Provide a way to return to the current approved offer without losing the current approved-limit context.

## 5. Business rules

- The customer enters a desired **total** credit limit.
- The requested total must be greater than the current approved limit.
- A request submission is not an approval.
- Reassessment and approval are subject to the configured business process.
- The current approved limit remains applicable until a higher limit is formally approved.
- Do not invent minimum/maximum request amounts, increments, eligibility rules, turnaround times, or reassessment criteria.
- Do not automatically add the requested amount to the current approved limit.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Initial | Show current approved limit and an empty desired-total input. |
| Input entered | Show the requested total clearly, separate from the current approved limit. |
| Empty/invalid input | Explain what needs correction; prevent submission. |
| Request not higher | Explain that the requested total must exceed the current approved limit. |
| Submitting | Show progress and prevent duplicate submissions. |
| Pending reassessment | Explain that the request is awaiting an outcome; retain the current approved limit. |
| Approved | Show the newly approved total only after formal approval is confirmed. |
| Declined | Explain that the requested increase was not approved; retain the current approved limit. |
| Service/network error | Show a recoverable error; do not imply that the request was submitted or approved unless confirmed. |

## 7. UI and responsive guidance

- Design mobile-first.
- Make the current approved limit and desired total limit easy to compare.
- Label the input explicitly as **Desired total credit limit**.
- Use appropriate numeric and currency formatting based on the product's configured currency.
- Keep the reassessment disclaimer close to the submit action.
- Use existing design-system inputs, buttons, typography, spacing, and feedback patterns.
- Maintain keyboard accessibility, readable validation messages, accessible focus states, and WCAG AA contrast.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If a reassessment service is unavailable:
- Use a clearly identified mock response.
- Make pending, approved, declined, and service-error outcomes testable.
- Keep mock outcomes separate from the current approved-limit data.
- Never treat a mock request as a real credit decision.
- Update the approved limit only in the mock approved outcome, and clearly identify it as simulated.

## 9. Out of scope / unresolved details

The following are not confirmed and must not be invented:
- Minimum or maximum higher-limit request.
- Permitted amount increments.
- Eligibility and reassessment criteria.
- Whether additional information or documents are required.
- Reassessment turnaround time.
- Whether the customer can submit another request after a decline or pending result.
- Backend service contract and decision codes.

## 10. Completion criteria

- The screen displays the current approved limit.
- The customer can enter a desired total credit limit.
- The input is clearly distinguished from an additional/incremental amount.
- Values that are not greater than the current approved limit cannot be submitted.
- Submission, pending, approved, declined, and error states are testable.
- The current approved limit remains unchanged unless formal approval of a higher limit is confirmed.
- The screen is responsive and all visible controls work.
