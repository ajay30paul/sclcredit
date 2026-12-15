# Screen 11 — Documentation Completion

## 1. Screen purpose

Confirm that the customer's SCL documentation stage has been completed after successful Digital Document Execution (DDE), and clearly introduce the next step: NACH mandate registration.

This screen is a transition and status-confirmation screen. It must not imply that the NACH mandate has already been registered or that funds have been disbursed.

## 2. Entry conditions

- The customer has completed Screen 10 — Agreement Acknowledgement and Execution.
- The DDE service has returned an explicit, confirmed success response.
- The completed documentation status is available to the journey.

Do not show documentation as completed if DDE is pending, failed, or unconfirmed.

## 3. Screen content

Show:
- A clear confirmation that the agreement/documentation stage is complete.
- A concise explanation that the customer has successfully completed the documentation step.
- The next step: register a NACH mandate to enable the applicable repayment collection.
- A clear primary action to continue to Screen 12 — NACH Mandate Registration.

Keep the status specific to documentation completion. Do not describe the overall credit-line journey as complete.

## 4. Behaviour and interactions

1. Read the confirmed DDE success status.
2. Display the documentation-completion confirmation only when success is confirmed.
3. Explain that NACH mandate registration is the next required step in the journey.
4. When the customer selects **Continue**, navigate to Screen 12 — NACH Mandate Registration.
5. Preserve the confirmed DDE/documentation status when navigating forward or back.
6. Do not initiate NACH registration automatically on this screen.

## 5. Business rules

- Documentation completion is dependent on confirmed DDE success.
- A DDE pending or failed response must not be treated as documentation completion.
- NACH mandate registration is a separate subsequent step.
- Documentation completion does not mean the mandate is registered.
- Documentation completion does not mean disbursement has occurred.
- Do not invent document identifiers, execution timestamps, legal status descriptions, or disbursement promises.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Confirmed completion | Show documentation-completion confirmation and next-step action. |
| DDE pending | Do not show completion; show that execution is still pending and provide a supported status/retry path. |
| DDE failed | Do not show completion; explain that documentation execution was not completed and provide a supported recovery path. |
| Status unavailable | Show a clear status-retrieval error; do not assume completion. |
| Service/network error | Show a recoverable error and retry path where supported. |

## 7. UI and responsive guidance

- Design mobile-first.
- Use a clear completion hierarchy without suggesting that the entire SCL journey is finished.
- Make the next step, NACH mandate registration, easy to understand.
- Use existing design-system status, icon, typography, spacing, and button patterns.
- Ensure accessible status messaging, keyboard navigation, readable focus states, and WCAG AA contrast.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If the DDE service is unavailable:
- Use a clearly identified mock DDE result.
- Show this screen only when the mock result explicitly represents successful execution.
- Keep pending and failed outcomes testable without marking documentation complete.
- Do not represent mock completion as a real legal execution.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Document reference numbers or completion timestamps.
- Additional documents or certificates issued to the customer.
- Whether a downloadable executed agreement is made available here.
- Exact NACH provider flow or mandate authentication method.
- Any claim that funds are ready, approved for immediate disbursement, or already credited.

## 10. Completion criteria

- Documentation completion is shown only after confirmed DDE success.
- Pending, failed, and unavailable DDE statuses do not appear as completed.
- The screen clearly identifies NACH mandate registration as the next step.
- Continuing navigates to Screen 12 — NACH Mandate Registration.
- The screen does not imply that mandate registration or disbursement is complete.
- The screen is responsive and all visible controls work.
