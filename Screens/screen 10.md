# Screen 10 — Agreement Acknowledgement and Execution

## 1. Screen purpose

Capture the customer's acknowledgement of the SCL agreement and initiate Digital Document Execution (DDE).

This screen follows the guided agreement review. It must clearly distinguish the customer's acknowledgement from the actual execution result. The journey must not treat an attempted execution as successful until the configured execution service confirms success.

## 2. Entry conditions

- The customer has completed Screen 9 — Guided DDE Review.
- The customer has had access to the complete original agreement.
- The latest agreement corresponds to the customer's confirmed SCL configuration.
- The agreement is available for execution through the configured DDE process.

Do not allow execution against an unavailable, stale, or mismatched agreement.

## 3. Screen content

Show:
- A clear heading indicating agreement acknowledgement and execution.
- A concise statement that the customer is confirming their acknowledgement of the agreement reviewed in the previous step.
- A link or action to reopen the complete original agreement.
- One final acknowledgement control, using the approved acknowledgement wording.
- A primary action to proceed with DDE execution.

The acknowledgement wording must be supplied or approved by the product/legal source. Do not invent legal consent text.

## 4. Behaviour and interactions

1. Display the agreement reference or version if supplied by the document source.
2. Allow the customer to reopen the complete agreement before acknowledging.
3. Require the customer to actively select the acknowledgement control.
4. Keep the execution action unavailable until the required acknowledgement is selected.
5. When the customer initiates execution, show a processing state and prevent duplicate submissions.
6. Submit the acknowledgement and execution request through the configured DDE integration.
7. Display the outcome only after receiving a response from the execution service.
8. If execution is pending, show a pending state and do not mark the agreement as executed.
9. If execution succeeds, navigate to or provide a clear transition to Screen 11 — Documentation Completion.
10. If execution fails, explain that execution was not confirmed and provide a retry path only when supported by the integration.

## 5. Business rules and security

- Acknowledgement is a deliberate customer action.
- Use the approved acknowledgement wording; do not create or alter legal consent language.
- Do not mark the agreement as acknowledged based only on viewing or scrolling through it.
- Do not mark DDE as successful until the execution service confirms success.
- Prevent duplicate execution requests while a request is in progress.
- Preserve the agreement version/reference associated with the execution request when supplied by the source.
- Do not invent OTP, e-signature, biometric, or other execution steps. Follow the configured DDE provider flow.
- Do not allow progression to documentation completion without confirmed DDE success.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Ready for acknowledgement | Show approved acknowledgement wording and the unchecked acknowledgement control. |
| Agreement reopened | Allow the customer to review the original agreement and return to acknowledgement. |
| Acknowledgement required | Keep execution unavailable until the customer actively acknowledges. |
| Executing | Show progress and prevent duplicate submissions. |
| Execution pending | Explain that the outcome is pending; do not show success. |
| Execution success | Confirm successful execution and allow continuation to Screen 11. |
| Execution failure | Show that execution was not confirmed; offer retry only if supported. |
| Service/network error | Show a clear error and avoid assuming that execution succeeded. |

## 7. UI and responsive guidance

- Design mobile-first.
- Keep the acknowledgement statement readable and clearly associated with its control.
- Make the original agreement easy to reopen.
- Keep the primary execution action visually distinct.
- Use existing design-system checkbox, button, document-link, typography, spacing, and feedback patterns.
- Ensure the acknowledgement control is keyboard accessible and has an accessible label.
- Do not rely on colour alone to communicate acknowledgement or execution status.
- Maintain WCAG AA contrast and appropriate touch targets.
- Do not modify global design tokens or shared components without approval.

## 8. Mock implementation guidance

If the DDE provider is unavailable:
- Use a clearly identified mock execution adapter.
- Make execution success, pending, failure, and service-error outcomes testable.
- Do not imply that a real legally binding execution has occurred in the mock.
- Keep acknowledgement state separate from execution outcome.
- Prevent navigation to Screen 11 unless the mock execution response explicitly returns the simulated success state.

## 9. Out of scope / unresolved details

The following details are not confirmed and must not be invented:
- Final acknowledgement wording.
- DDE provider and exact execution method.
- Whether an OTP or additional authentication is required during execution.
- Signature or certificate details.
- Execution turnaround time.
- Retry limits and recovery process.
- Legal evidence, audit trail, and document-version retention rules.

## 10. Completion criteria

- The customer can reopen the complete original agreement.
- The approved acknowledgement wording is displayed.
- The customer must actively acknowledge before execution can start.
- Duplicate execution submissions are prevented.
- Pending, success, failure, and service-error states are handled distinctly.
- Execution is considered successful only after explicit confirmation from the configured service.
- Only confirmed execution success allows progression to Screen 11 — Documentation Completion.
- The screen is responsive and all visible controls work.
