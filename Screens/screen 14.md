# Screen 14 — Disbursement Status

## 1. Screen purpose
Communicate the disbursement status of the customer's SCL withdrawal after the required documentation and NACH mandate steps. The screen must distinguish a disbursement request, processing state, successful credit, and failure.

A registered NACH mandate does not itself prove that funds have been disbursed. Show a successful disbursement outcome only when the disbursement source/system explicitly confirms it.

## 2. Entry conditions
- The customer reaches this screen after the preceding journey requirements have been satisfied, including confirmed DDE documentation completion and the required NACH mandate outcome.
- Retrieve the latest confirmed withdrawal details and the disbursement status from the relevant source system.
- Use the bank account confirmed earlier in the journey.
- If the disbursement request has not been initiated, do not imply that processing has started. Show only the next action supported by the configured product flow.

## 3. Information to display
Display only confirmed application and source-system data:
- Disbursement status.
- Approved credit limit, clearly distinguished from the withdrawal amount.
- Confirmed withdrawal amount.
- Selected repayment plan and tenure.
- Masked destination bank account.
- Transaction/reference number, if returned.
- Disbursement timestamp, if returned.
- Any source-provided failure or pending reason that is appropriate to show.

Do not invent or hardcode:
- Disbursement completion time or SLA.
- Transaction/reference number.
- Bank credit confirmation, UTR, or transaction date.
- Fees, deductions, net credit amount, or tax details unless supplied by the approved calculation/source.
- A promise that funds will be credited within a particular period.

## 4. Disbursement states

### Ready / not yet initiated
- Explain that the application has completed the preceding steps, but disbursement has not yet been confirmed as initiated.
- Show a disbursement action only if the approved journey and integration explicitly require customer initiation.
- Do not show a processing indicator or success message without a corresponding source state.

### Initiating
- Show progress while the disbursement request is being submitted.
- Prevent duplicate submissions.
- Preserve the request context if the response is delayed or times out.

### Processing
- Show only when the source system reports that disbursement is in progress.
- Explain that the transfer is being processed and is not yet confirmed as credited.
- Provide a status refresh/check action only if supported.
- Do not represent processing as successful completion.

### Successful
- Show only after explicit confirmation from the disbursement source/system.
- State that the confirmed withdrawal amount has been disbursed to the masked selected bank account.
- Display transaction/reference details and timestamp only when returned.
- Keep the approved credit limit and withdrawal amount visually distinct.
- Do not claim that a bank statement has been updated unless that is separately confirmed.

### Failed
- Show when the source system explicitly reports disbursement failure.
- Display a safe, source-provided reason if available.
- Do not claim that funds were credited.
- Provide retry or support actions only as permitted by the configured process.
- Avoid duplicate disbursement requests; check the status of the existing request before any retry.

### Unknown / service or network error
- Explain that the latest disbursement status could not be confirmed.
- Do not show success or failure without a source response.
- Check the existing transaction/request status before allowing another attempt.
- Keep the customer on a recoverable status view and provide only supported refresh, resume, or support actions.

## 5. Primary interactions
- **Refresh status:** available only if the source integration supports status checks.
- **Retry / resume:** available only when the source confirms that retry is safe and supported.
- **View transaction details:** show only details returned by the source.
- **Continue / finish:** enable only after confirmed successful disbursement and only if a subsequent journey action is configured.

Prevent duplicate disbursement requests while a prior request is initiating, processing, or unresolved.

## 6. Business rules and validations
- Disbursement must use the same bank account selected and confirmed earlier in the journey, unless an explicitly approved correction flow exists.
- Use the latest confirmed withdrawal amount and repayment configuration.
- The approved credit limit is not the same as the withdrawal amount.
- NACH mandate registration is a prerequisite/status in the journey, not proof of disbursement.
- DDE completion is not proof of disbursement.
- A request submission, loading animation, redirect, or customer action is not proof of successful credit.
- Only an explicit source-system success response can produce the successful state.
- Do not invent deductions, net proceeds, transaction identifiers, or timing commitments.

## 7. Navigation
- Entry: after the required preceding journey steps and the configured disbursement initiation/processing flow.
- Confirmed success: show the completion state and the next configured action, if any.
- Processing or unknown: remain on this screen and allow supported status checking.
- Failure: remain on this screen or follow the configured recovery/support path.
- Do not invent a further screen or post-disbursement workflow beyond the approved SCL journey definition.

## 8. UI and accessibility requirements
- Follow the existing mobile-first design system and component library.
- Make the current status and next action immediately clear.
- Use status text and an appropriate icon; do not rely on colour alone.
- Mask sensitive bank account information.
- Provide accessible labels, logical focus order, sufficient contrast, and clear loading/error feedback.
- Keep the layout usable on narrow mobile viewports.

## 9. Completion criteria
- The screen reflects the latest available disbursement source status.
- Processing, success, failure, and unknown outcomes are distinct.
- Successful disbursement is shown only after explicit source-system confirmation.
- The confirmed withdrawal amount is not confused with the approved credit limit.
- The destination account is consistent with the earlier confirmed selection.
- No unsupported transaction details, timing promises, or credit confirmations are fabricated.
